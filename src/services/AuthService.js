// ==================== USER AUTHENTICATION SERVICE ====================
// Services for user registration, login, and email verification

import { supabase } from "./SupabaseService";
import { sendOTPEmail, sendWelcomeEmail } from "./EmailService";
import bcrypt from "bcryptjs"; // You'll need to: npm install bcryptjs

// ==================== USER REGISTRATION ====================
export const registerUser = async (email, username, password) => {
  try {
    console.log("📝 Attempting registration for:", { email, username });

    // Validate input
    if (!email || !username || !password) {
      throw new Error("Email, username, and password are required");
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from("users")
      .select("id")
      .or(`email.eq.${email},username.eq.${username}`)
      .single();

    if (existingUser) {
      throw new Error("Email or username already registered");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Generate OTP (6-digit code)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 15 * 60000); // 15 minutes

    // Create user in database (not verified yet)
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          email,
          username,
          password_hash: passwordHash,
          is_verified: false,
          otp_code: otp,
          otp_expires_at: otpExpires,
        },
      ])
      .select();

    if (error) {
      console.error("Registration error:", error);
      throw error;
    }

    console.log("✅ User registered successfully. Sending OTP email...");

    // Send OTP email
    try {
      await sendOTPEmail(email, otp, username);
    } catch (emailError) {
      console.warn("⚠️ OTP email send warning:", emailError.message);
      // Don't throw - user is registered even if email fails
    }

    // Return success with optional OTP for development
    return {
      success: true,
      userId: data?.[0]?.id,
      message: "Registration successful. Check email for OTP.",
      // REMOVE IN PRODUCTION: otp only for development
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
    };
  } catch (error) {
    console.error("❌ Registration failed:", error.message);
    throw error;
  }
};

// ==================== VERIFY OTP ====================
export const verifyOTP = async (email, otpCode) => {
  try {
    console.log("🔐 Verifying OTP for:", email);

    // Get user
    const { data: user, error: fetchError } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (fetchError || !user) {
      throw new Error("User not found");
    }

    // Check if OTP is expired
    if (new Date(user.otp_expires_at) < new Date()) {
      throw new Error("OTP has expired. Please register again.");
    }

    // Check if OTP matches
    if (user.otp_code !== otpCode) {
      throw new Error("Invalid OTP code");
    }

    // Mark user as verified
    const { error: updateError } = await supabase
      .from("users")
      .update({
        is_verified: true,
        otp_code: null,
        otp_expires_at: null,
      })
      .eq("id", user.id);

    if (updateError) throw updateError;

    console.log("✅ Email verified successfully");

    // Send welcome email
    try {
      await sendWelcomeEmail(user.email, user.username);
    } catch (emailError) {
      console.warn("⚠️ Welcome email send warning:", emailError.message);
      // Don't throw - email delivery is not critical
    }

    return {
      success: true,
      userId: user.id,
      message: "Email verified successfully. You can now login.",
    };
  } catch (error) {
    console.error("❌ OTP verification failed:", error.message);
    throw error;
  }
};

// ==================== USER LOGIN ====================
export const loginUser = async (emailOrUsername, password) => {
  try {
    console.log("🔑 Attempting login for:", emailOrUsername);

    // First, try regular user login
    try {
      const { data: user, error: fetchError } = await supabase
        .from("users")
        .select("*")
        .or(`email.eq.${emailOrUsername},username.eq.${emailOrUsername}`)
        .single();

      if (user && !fetchError) {
        // Check if verified
        if (!user.is_verified) {
          throw new Error("Please verify your email first");
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
          password,
          user.password_hash,
        );

        if (!isPasswordValid) {
          throw new Error("Invalid password");
        }

        // Update last login
        await supabase
          .from("users")
          .update({ last_login: new Date() })
          .eq("id", user.id);

        console.log("✅ User logged in successfully");

        return {
          success: true,
          userId: user.id,
          email: user.email,
          username: user.username,
          isVerified: user.is_verified,
          isAdmin: false,
        };
      }
    } catch (userErr) {
      console.log("👤 Regular user login failed, trying admin...");
    }

    // Try admin login with legacy system (Base64 encoding)
    const adminResult = await loginAdminLegacy(emailOrUsername, password);
    if (adminResult) {
      return adminResult;
    }

    throw new Error("Invalid credentials");
  } catch (error) {
    console.error("❌ Login failed:", error.message);
    throw error;
  }
};

// ==================== ADMIN LOGIN (LEGACY) ====================
export const loginAdminLegacy = async (username, password) => {
  try {
    // Legacy admin credentials (Base64 encoded)
    const ADMIN_USERNAME = "jaisnav";
    const ADMIN_PASSWORD_ENCODED = btoa("sivamaha76@S"); // Base64 encoding

    if (
      username === ADMIN_USERNAME &&
      btoa(password) === ADMIN_PASSWORD_ENCODED
    ) {
      console.log("✅ Admin logged in successfully (legacy)");
      return {
        success: true,
        userId: "admin-" + ADMIN_USERNAME,
        email: "admin@neuralblog.local",
        username: ADMIN_USERNAME,
        isVerified: true,
        isAdmin: true,
      };
    }

    return null;
  } catch (error) {
    console.error("❌ Admin login error:", error.message);
    return null;
  }
};

// ==================== RESEND OTP ====================
export const resendOTP = async (email) => {
  try {
    console.log("🔄 Resending OTP for:", email);

    // Get user
    const { data: user, error: fetchError } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (fetchError || !user) {
      throw new Error("User not found");
    }

    // Check if user is already verified
    if (user.is_verified) {
      throw new Error("This email is already verified. Please login.");
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 15 * 60000); // 15 minutes

    // Update OTP in database
    const { error: updateError } = await supabase
      .from("users")
      .update({
        otp_code: otp,
        otp_expires_at: otpExpires,
      })
      .eq("id", user.id);

    if (updateError) throw updateError;

    // Send OTP email
    try {
      await sendOTPEmail(email, otp, user.username);
    } catch (emailError) {
      console.warn("⚠️ Email send warning:", emailError.message);
      // Don't throw - user still has valid OTP in database
    }

    console.log("✅ OTP resent successfully");

    return {
      success: true,
      message: "New OTP sent to email",
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
    };
  } catch (error) {
    console.error("❌ Resend OTP failed:", error.message);
    throw error;
  }
};

// ==================== ADD TO FAVORITES ====================
export const addToFavorites = async (userId, blogId) => {
  try {
    console.log("⭐ Adding blog to favorites:", { userId, blogId });

    const { error } = await supabase
      .from("favorites")
      .insert([{ user_id: userId, blog_id: blogId }]);

    if (error) {
      if (error.code === "23505") {
        throw new Error("Already in favorites");
      }
      throw error;
    }

    console.log("✅ Added to favorites");
    return true;
  } catch (error) {
    console.error("❌ Error adding to favorites:", error.message);
    throw error;
  }
};

// ==================== REMOVE FROM FAVORITES ====================
export const removeFromFavorites = async (userId, blogId) => {
  try {
    console.log("💔 Removing blog from favorites:", { userId, blogId });

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", userId)
      .eq("blog_id", blogId);

    if (error) throw error;

    console.log("✅ Removed from favorites");
    return true;
  } catch (error) {
    console.error("❌ Error removing from favorites:", error.message);
    throw error;
  }
};

// ==================== GET USER FAVORITES ====================
export const getUserFavorites = async (userId) => {
  try {
    console.log("📚 Fetching favorites for user:", userId);

    const { data, error } = await supabase
      .from("favorites")
      .select("blog_id")
      .eq("user_id", userId);

    if (error) throw error;

    return data.map((fav) => fav.blog_id);
  } catch (error) {
    console.error("❌ Error fetching favorites:", error.message);
    throw error;
  }
};

// ==================== GET DASHBOARD STATS ====================
export const getDashboardStats = async () => {
  try {
    console.log("📊 Fetching dashboard statistics");

    // Get user stats
    const { data: userStats } = await supabase
      .from("user_stats")
      .select("*")
      .single();

    // Get engagement stats
    const { data: engagementStats } = await supabase
      .from("engagement_stats")
      .select("*")
      .single();

    // Get recent activity
    const { data: recentActivity } = await supabase
      .from("recent_activity")
      .select("*")
      .single();

    console.log("✅ Dashboard stats fetched");

    return {
      users: userStats,
      engagement: engagementStats,
      recentActivity: recentActivity,
    };
  } catch (error) {
    console.error("❌ Error fetching dashboard stats:", error.message);
    throw error;
  }
};

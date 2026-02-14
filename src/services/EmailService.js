// ==================== EMAIL SERVICE ====================
// Handles sending OTP emails to users
// Configured for Brevo (formerly Sendinblue)

// SETUP INSTRUCTIONS:
// 1. Sign up for free at https://www.brevo.com
// 2. Get your API key from Settings > API Keys
// 3. Create .env.local with: REACT_APP_BREVO_API_KEY=your_key_here
// 4. Update sendOTPEmail() with your sender email

export const sendOTPEmail = async (recipientEmail, otp, username) => {
  try {
    const apiKey = process.env.REACT_APP_BREVO_API_KEY;

    // Show OTP in console during development if no API key
    if (!apiKey) {
      console.warn(
        "⚠️ Email Service: No REACT_APP_BREVO_API_KEY found in .env.local",
      );
      console.log("📧 OTP for development:", otp);
      return {
        success: true,
        isDevelopment: true,
        message: "Development mode: Check console for OTP",
        otp: otp, // Only for development
      };
    }

    console.log("📧 Sending OTP email to:", recipientEmail);

    // Use Brevo API v3 to send email
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "Insights Hub",
          email: "jaisnavs76@gmail.com",
        },
        to: [
          {
            email: recipientEmail,
            name: username || "User",
          },
        ],
        subject: "Email Verification - Your OTP Code",
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #1dd1a1, #2ee7b6); padding: 40px; border-radius: 10px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 32px;">Neural Net</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 10px 0;">Email Verification</p>
            </div>
            
            <div style="padding: 40px; background: #f5f5f5;">
              <p style="font-size: 16px; color: #333; margin: 0 0 20px 0;">
                Hi ${username || "User"},
              </p>
              
              <p style="font-size: 14px; color: #666; margin: 0 0 30px 0;">
                Thank you for registering with Neural Net! Please verify your email address using the code below:
              </p>
              
              <div style="background: white; padding: 30px; border-radius: 8px; text-align: center; margin: 30px 0;">
                <div style="font-size: 48px; font-weight: bold; color: #1dd1a1; letter-spacing: 8px;">
                  ${otp}
                </div>
                <p style="color: #999; font-size: 12px; margin: 15px 0 0 0;">
                  This code will expire in 15 minutes
                </p>
              </div>
              
              <p style="font-size: 14px; color: #666; margin: 30px 0;">
                If you didn't request this verification, you can safely ignore this email.
              </p>
              
              <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;" />
              
              <p style="font-size: 12px; color: #999; margin: 0;">
                © 2026 Neural Net. All rights reserved.
              </p>
            </div>
          </div>
        `,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("❌ Email sending failed:", result);
      throw new Error(result.message || "Failed to send email");
    }

    console.log("✅ OTP email sent successfully");
    return {
      success: true,
      message: "OTP sent to email",
      messageId: result.messageId,
    };
  } catch (error) {
    console.error("❌ Email service error:", error.message);
    throw error;
  }
};

// ==================== RESEND OTP EMAIL ====================
export const resendOTPEmail = async (email, otp, username) => {
  try {
    console.log("🔄 Resending OTP to:", email);
    return await sendOTPEmail(email, otp, username);
  } catch (error) {
    console.error("❌ Resend failed:", error.message);
    throw error;
  }
};

// ==================== WELCOME EMAIL ====================
export const sendWelcomeEmail = async (userEmail, username) => {
  try {
    const apiKey = process.env.REACT_APP_BREVO_API_KEY;

    if (!apiKey) {
      console.log("📧 Welcome email (dev mode) for:", username);
      return { success: true, isDevelopment: true };
    }

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "Insights Hub",
          email: "jaisnavs76@gmail.com",
        },
        to: [{ email: userEmail, name: username }],
        subject: "Welcome to Neural Net!",
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #1dd1a1, #2ee7b6); padding: 40px; border-radius: 10px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 32px;">Welcome to Neural Net!</h1>
            </div>
            
            <div style="padding: 40px; background: #f5f5f5;">
              <p style="font-size: 16px; color: #333; margin: 0 0 20px 0;">
                Hi ${username},
              </p>
              
              <p style="font-size: 14px; color: #666; line-height: 1.6;">
                Your account has been successfully created and verified. You can now log in and start exploring amazing stories and thoughts from our community.
              </p>
              
              <p style="text-align: center; margin: 30px 0;">
                <a href="http://localhost:3008" style="background: linear-gradient(135deg, #1dd1a1, #2ee7b6); color: white; padding: 12px 30px; text-decoration: none; border-radius: 20px; font-weight: 600;">
                  Start Exploring
                </a>
              </p>
              
              <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;" />
              
              <p style="font-size: 12px; color: #999; margin: 0;">
                © 2026 Neural Net. All rights reserved.
              </p>
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send welcome email");
    }

    console.log("✅ Welcome email sent successfully");
    return { success: true };
  } catch (error) {
    console.error("❌ Welcome email error:", error.message);
    // Don't throw - welcome email is not critical
    return { success: false };
  }
};


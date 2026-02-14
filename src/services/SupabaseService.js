import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;

// Log to verify environment variables are loaded
console.log("🔍 Supabase Configuration Check:", {
  url: SUPABASE_URL ? "✅ SET" : "❌ MISSING",
  key: SUPABASE_ANON_KEY ? "✅ SET" : "❌ MISSING",
});

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    "❌ FATAL: Missing Supabase credentials. Please check .env.local file.",
  );
  console.log(
    "Expected .env.local in C:/Users/jaisn/Desktop/dum/blog/.env.local",
  );
  console.log("REACT_APP_SUPABASE_URL=https://YOUR_PROJECT.supabase.co");
  console.log("REACT_APP_SUPABASE_ANON_KEY=sb_publishable_...");
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==================== CONNECTION TEST ====================
export const testConnection = async () => {
  try {
    console.log("🔗 Testing Supabase connection...");
    const { error } = await supabase
      .from("blogs")
      .select("count", { count: "exact" });

    if (error) {
      console.error("❌ Connection Error:", error.message);
      throw error;
    }
    console.log("✅ Supabase Connected Successfully");
    return true;
  } catch (error) {
    console.error("❌ Connection Test Failed:", error.message);
    return false;
  }
};

// Fetch all blogs
export const fetchBlogs = async () => {
  try {
    console.log("📥 Fetching blogs from Supabase...");
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("❌ Fetch Error Details:", {
        message: error.message,
        code: error.code,
        details: error.details,
      });
      throw error;
    }
    console.log(`✅ Successfully fetched ${data?.length || 0} blogs`);
    return data || [];
  } catch (error) {
    console.error("❌ Error fetching blogs:", error.message);
    throw error;
  }
};

// Create a new blog
export const createBlog = async (blog) => {
  try {
    console.log("📝 Creating new blog:", {
      title: blog.title,
      author: blog.author,
    });

    const { data, error } = await supabase
      .from("blogs")
      .insert([
        {
          title: blog.title,
          content: blog.content,
          author: blog.author,
          likes: 0,
        },
      ])
      .select();

    if (error) {
      console.error("❌ Create Error Details:", {
        message: error.message,
        code: error.code,
        details: error.details,
      });
      throw new Error(`Failed to create blog: ${error.message}`);
    }

    console.log("✅ Blog created successfully with ID:", data?.[0]?.id);
    return data?.[0] || null;
  } catch (error) {
    console.error("❌ Error creating blog:", error.message);
    throw error;
  }
};

// Update a blog
export const updateBlog = async (id, blog) => {
  try {
    console.log("✏️ Updating blog ID:", id);

    const { data, error } = await supabase
      .from("blogs")
      .update({
        title: blog.title,
        content: blog.content,
        author: blog.author,
      })
      .eq("id", id)
      .select();

    if (error) {
      console.error("❌ Update Error Details:", {
        message: error.message,
        code: error.code,
      });
      throw error;
    }

    console.log("✅ Blog updated successfully");
    return data?.[0] || null;
  } catch (error) {
    console.error("❌ Error updating blog:", error.message);
    throw error;
  }
};

// Delete a blog
export const deleteBlog = async (id) => {
  try {
    console.log("🗑️ Deleting blog ID:", id);

    const { error } = await supabase.from("blogs").delete().eq("id", id);

    if (error) {
      console.error("❌ Delete Error Details:", {
        message: error.message,
        code: error.code,
      });
      throw error;
    }

    console.log("✅ Blog deleted successfully");
    return true;
  } catch (error) {
    console.error("❌ Error deleting blog:", error.message);
    throw error;
  }
};

// Toggle like for a blog
export const toggleLikeBlog = async (blogId, userId = "anonymous") => {
  try {
    console.log("❤️ Toggling like for blog ID:", blogId);

    // Get current like count
    const { data: blog, error: fetchError } = await supabase
      .from("blogs")
      .select("likes")
      .eq("id", blogId)
      .single();

    if (fetchError) {
      throw fetchError;
    }

    // For now, we'll just toggle by incrementing/decrementing
    // In future, can track per-user likes for logged-in users only
    const currentLikes = blog?.likes || 0;
    const isCurrentlyLiked = currentLikes > 0; // Simple toggle for now

    if (isCurrentlyLiked) {
      // Unlike: decrement
      console.log("👎 Removing like...");
      const newLikes = Math.max(0, currentLikes - 1);

      const { error: updateError } = await supabase
        .from("blogs")
        .update({ likes: newLikes })
        .eq("id", blogId);

      if (updateError) {
        throw updateError;
      }

      console.log("✅ Like removed. New count:", newLikes);
      return { liked: false, count: newLikes };
    } else {
      // Like: increment
      console.log("👍 Adding like...");
      const newLikes = currentLikes + 1;

      const { error: updateError } = await supabase
        .from("blogs")
        .update({ likes: newLikes })
        .eq("id", blogId);

      if (updateError) {
        throw updateError;
      }

      console.log("✅ Like added. New count:", newLikes);
      return { liked: true, count: newLikes };
    }
  } catch (error) {
    console.error("❌ Error toggling like:", error.message);
    throw error;
  }
};

// Increment view count
export const addViewBlog = async (blogId) => {
  try {
    console.log("👁️ Incrementing view for blog ID:", blogId);

    const { data: blog } = await supabase
      .from("blogs")
      .select("views")
      .eq("id", blogId)
      .single();

    const newViews = (blog?.views || 0) + 1;

    const { error } = await supabase
      .from("blogs")
      .update({ views: newViews })
      .eq("id", blogId);

    if (error) {
      console.error("❌ View Error:", error.message);
      throw error;
    }

    console.log("✅ View added. New count:", newViews);
    return newViews;
  } catch (error) {
    console.error("❌ Error adding view:", error.message);
    throw error;
  }
};

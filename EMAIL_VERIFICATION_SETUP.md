# 📧 Email Verification Setup Guide

Your email verification system is now fully implemented! Follow these steps to enable email sending.

## 🚀 Quick Start (Development Mode)

In **development mode**, the system will:

- Generate OTPs automatically
- Show OTP in browser console
- Display it in the UI during registration
- Allow testing without email configuration

**No setup needed!** Just register normally and check the console or success message for the OTP.

---

## 📬 Production Setup (With Real Email)

To send actual emails, use **Brevo** (formerly Sendinblue) - it's free with 300 emails/day.

### Step 1: Create Brevo Account

1. Go to https://www.brevo.com
2. Sign up (free)
3. Verify your email
4. Go to **Settings > API Keys**
5. Copy your **API Key**

### Step 2: Create .env.local File

In your project root (`c:\Users\jaisn\Desktop\dum\blog`), create a file called `.env.local`:

```
REACT_APP_BREVO_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key from Brevo.

### Step 3: Verify Sender Email (Important!)

In `EmailService.js`, update the sender email:

```javascript
sender: {
  name: "Insights Hub",
  email: "your-verified-email@example.com",  // ← Change this!
},
```

Use the email address you verified in Brevo.

### Step 4: Restart Your App

```bash
npm start
```

---

## ✅ Verification Flow

### New User Registration

1. User fills registration form
2. System creates account in database
3. **System generates 6-digit OTP**
4. **Email sent with OTP** (if configured) or shown in console
5. User enters OTP in "Verify OTP" tab
6. Email marked as verified
7. Welcome email sent
8. User can now login

### Existing User Login

1. User enters username/email + password
2. System checks database (bcryptjs password hash)
3. System verifies email status
4. If verified → Login successful
5. If not verified → "Please verify your email first" error

---

## 🔍 Key Features Implemented

✅ **User Registration** with bcryptjs password hashing  
✅ **OTP Generation** (6-digit, 15-minute expiration)  
✅ **Email Verification** before login allowed  
✅ **Resend OTP** button if user didn't receive  
✅ **Welcome Email** after successful verification  
✅ **Admin Fallback** (legacy Base64 auth still works)  
✅ **Development Mode** shows OTP in console

---

## 📊 Database Schema (Already Updated)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE,
  otp_code TEXT,
  otp_expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Run this in Supabase**: Copy/paste `SUPABASE_SETUP_V2.sql` into Supabase SQL Editor

---

## 🛠️ Services Created

### EmailService.js

- `sendOTPEmail()` - Sends OTP after registration
- `resendOTPEmail()` - Resends OTP if user missed it
- `sendWelcomeEmail()` - Welcome email after verification

### AuthService.js (Updated)

- `registerUser()` - Creates user + sends OTP email
- `verifyOTP()` - Marks user verified + sends welcome
- `loginUser()` - Checks verification status
- `resendOTP()` - Generates new OTP + resends email

### AuthModal.jsx (Updated)

- Registration form
- OTP verification form with **Resend OTP** button
- Login form (requires verified email)

---

## 🧪 Testing the Flow

### Without Email Service (Dev Mode)

```
1. Click "Create Account"
2. Fill form (email, username, password)
3. Check browser console for OTP ← Look here!
4. Click "Verify OTP" tab
5. Enter the OTP from console
6. Click "Verify OTP" button
7. Success! → Now can login
```

### With Email Service (Production)

```
1. Click "Create Account"
2. Fill form (email, username, password)
3. Check email inbox for OTP
4. Click "Verify OTP" tab
5. Enter OTP from email
6. Click "Verify OTP" button
7. Success! → Welcome email received
8. Now can login
```

---

## ⚠️ Important Notes

1. **OTP Expires in 15 minutes** - User must verify before expiration
2. **Already Verified Users** - Can login immediately
3. **Admin Account** - Uses legacy Base64 auth (jaisnav/sivamaha76@S)
4. **Email is Case-Sensitive** - noreply@brevo.com won't work as sender
5. **API Rate Limits** - Brevo free tier: 300 emails/day
6. **.env.local is Secret** - Never commit to Git! Add to .gitignore

---

## 🐛 Troubleshooting

### "Email Service: No REACT_APP_BREVO_API_KEY found"

→ You're in development mode, check console for OTP

### "Invalid email from sender"

→ Update sender email in EmailService.js to match Brevo

### "OTP expired"

→ User took too long (>15 min), click "Resend OTP"

### "Email or username already registered"

→ Account exists, use login instead

### Email not received?

1. Check spam folder
2. Verify sender email in Brevo
3. Check API key is correct
4. Check console logs for errors

---

## 📱 API Reference

### registerUser(email, username, password)

Returns: `{ success: true, userId, message, otp? }`

### verifyOTP(email, otpCode)

Returns: `{ success: true, userId, message }`

### loginUser(emailOrUsername, password)

Returns: `{ success: true, userId, username, email, isVerified }`

### resendOTP(email)

Returns: `{ success: true, message, otp? }`

---

## ✨ Next Steps

1. Run SUPABASE_SETUP_V2.sql in Supabase
2. Create .env.local with REACT_APP_BREVO_API_KEY
3. Test registration → OTP verification → Login
4. Test resend OTP functionality
5. Verify welcome emails work
6. Deploy to production!

---

**Questions?** Check the console logs for detailed error messages.

# 📱 Firebase Phone Authentication Setup Guide

## ✅ Quick Checklist to Enable Real SMS OTP

Follow these steps to ensure real OTPs are sent (not test codes):

---

## **Step 1: Remove Your Number from Testing List**

If you added your phone number to Firebase's "Phone numbers for testing" list, Firebase blocks real SMS and only sends test code `123456`.

### To Remove It:

1. **Open Firebase Console**: https://console.firebase.google.com/
2. Navigate to: **Authentication** → **Sign-in method**
3. Scroll down to **"Phone numbers for testing"**
4. Click the **trash icon** next to your number to delete it
5. **Save changes**

**Result**: Your number will now receive a real SMS with an actual OTP code.

---

## **Step 2: Authorize "localhost" & Your Local IP**

Firebase blocks SMS requests from unauthorized domains for security. You must whitelist your development environment.

### To Add Authorized Domains:

1. **Open Firebase Console**: https://console.firebase.google.com/
2. Navigate to: **Authentication** → **Settings** tab
3. Scroll to **"Authorized domains"**
4. Click **"Add domain"**

### Add These Domains:

```
✅ localhost
✅ 127.0.0.1
```

### If Testing on Mobile Phone (same WiFi):

Get your computer's local IP address:

**Windows (Command Prompt)**:
```bash
ipconfig
```
Look for "IPv4 Address" under your WiFi network (e.g., `192.168.1.5`)

**Mac/Linux (Terminal)**:
```bash
ifconfig
```
Look for `inet` under your WiFi interface

Then add it to Authorized domains:
```
✅ 192.168.1.5  (or your local IP)
```

**Save changes** ✅

---

## **Step 3: Enable Identity Platform (If Needed)**

Google is migrating Firebase Auth to Identity Platform. If you see a banner in your Firebase Console:

1. Click **"Upgrade to Identity Platform"** (it's still free for first 50k monthly active users)
2. This ensures full SMS support

---

## **Step 4: Check Browser Console for Errors**

When OTP sending fails, open your browser's developer tools to see the exact error:

### How to Open Console:

- **Windows/Linux**: Press `F12` → Click **"Console"** tab
- **Mac**: Press `Cmd + Option + I` → Click **"Console"** tab

### Common Errors & Fixes:

| Error | Cause | Solution |
|-------|-------|----------|
| `auth/invalid-phone-number` | Phone format is wrong | Ensure format is `+91XXXXXXXXXX` (10 digits) |
| `auth/quota-exceeded` | Used 10k SMS/month limit | Upgrade plan or wait for next month |
| `auth/too-many-requests` | Tried too many times quickly | Wait 30 minutes before trying again |
| `auth/app-not-authorized` | Recaptcha failed | Check if localhost is in Authorized domains |
| `auth/network-request-failed` | No internet connection | Check WiFi/internet connection |

---

## **Step 5: Test OTP Flow**

Once authorized, test the OTP flow:

1. **Open your app**: http://localhost:5173/
2. **Enter name**: Any name
3. **Enter mobile**: 10-digit number (e.g., `9876543210`)
4. **Click "Send OTP"** button
5. **Check your phone**: Real SMS should arrive in 10-20 seconds
6. **Enter OTP code** from SMS
7. **Click "Verify"** to complete login

---

## **Step 6: Firebase Free Tier Limits**

**Spark Plan** (Free) includes:

- ✅ **10,000 SMS verifications/month**
- ✅ **50,000 monthly active users**
- ✅ Unlimited phone auth

This is more than enough for development!

---

## **Common Issues & Solutions**

### Issue: OTP sent but I didn't receive it

**Fix**:
1. Check **Authorized domains** includes localhost/your IP
2. Check phone number format (`+91XXXXXXXXXX`)
3. Wait 30 seconds (SMS can take 10-20 seconds)
4. Check spam folder on your phone
5. Try a different number

### Issue: "Recaptcha Error" appears

**Fix**:
1. Refresh the page
2. Make sure reCAPTCHA container exists in HTML
3. Clear browser cache
4. Check if Firebase project is active

### Issue: Daily quota exceeded

**Fix**:
1. Firebase has daily request limits (usually 100-1000/day depending on plan)
2. Wait until next day
3. Consider upgrading to pay-as-you-go plan

---

## **Useful Firebase Links**

| Link | Purpose |
|------|---------|
| [Firebase Console](https://console.firebase.google.com/) | Manage your project |
| [Firebase Auth Docs](https://firebase.google.com/docs/auth/web/phone-auth) | Phone Auth guide |
| [Firebase Pricing](https://firebase.google.com/pricing) | Check SMS pricing |
| [Firebase Status](https://status.firebase.google.com/) | Check service status |

---

## **Phone Number Format**

Make sure you use the correct format:

**For India** (Most Common):
```
Input: 9876543210 (10 digits without country code)
Firebase receives: +919876543210 (with +91 prefix added by code)
```

**For Other Countries**:
- **USA**: +1 (10 digits)
- **UK**: +44 (10-11 digits)
- **Pakistan**: +92 (10 digits)

---

## **Next Steps**

After setting up real SMS:

1. ✅ Test login with your real phone number
2. ✅ Verify geolocation is captured (check browser location permission)
3. ✅ Navigate to Dashboard and test hospital features
4. ✅ Commit changes to Git

---

## **Support**

If still having issues:

1. **Check Firebase Status**: https://status.firebase.google.com/
2. **Read Firebase Docs**: https://firebase.google.com/docs/auth/web/phone-auth
3. **Open Browser Console** (F12) and share the exact error message
4. **Check internet connection** and try a different phone number

**Happy coding! 🚀**

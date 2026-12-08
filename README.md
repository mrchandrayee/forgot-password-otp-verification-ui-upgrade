# Forgot Password & OTP Verification UI Upgrade — Episode 3

A complete responsive HTML/CSS/JavaScript reconstruction of the uploaded 60.1-second video.

## What is shown in the video
- Main title: FORGOT PASSWORD & OTP VERIFICATION UI UPGRADE
- Episode badge: EPISODE - 3
- Basic UI and Premium UI versions.
- Forgot Password form with Email Address and Send Reset Link.
- Back to Login link.
- Email confirmation screen (“Check your email”).
- Six-digit Verify Your Account OTP screen.
- Code expiry countdown and Resend Code action.
- Account verified success screen.
- The video ends by previewing the next episode: Reset Password UI Upgrade.

## Features implemented
- Two independent flows: Basic and Premium.
- Responsive split illustration/form cards (stacked on mobile).
- Email validation and masked email confirmation.
- Six separate OTP boxes with auto-advance, backspace, arrow navigation and paste support.
- 2-minute countdown, expiry handling and resend control.
- OTP verification and success screen.
- Accessible labels and status messages.

## Run locally
No dependencies or build tools required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Demo flow
1. Enter a valid email, e.g. `demo@example.com`.
2. Click **Send Reset Link**.
3. Click **Enter verification code**.
4. Enter demo OTP: **123456**.
5. Click **Verify & Continue**.
6. Click **Continue** to see the next-step notice.

## Important backend note
This is a functional front-end demo. The recording does not show a real API contract, mail provider, OTP secret, database, or authentication backend. Email delivery and OTP verification are simulated in the browser; the demo OTP is `123456`. Do not use this client-side demo for real account security. A production implementation needs server-generated, expiring, single-use OTPs, rate limiting, secure reset tokens and backend email delivery.

## Source extraction note
The editor panels in the recording show HTML, CSS and JavaScript, but not every original line is legible at the recording resolution. This project reconstructs the visible screens and demonstrated flow rather than claiming a byte-for-byte extraction of the original source.

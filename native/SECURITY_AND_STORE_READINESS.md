# Security & Store Readiness — Miami Limo Network

Pre-submission check for Apple App Store and Google Play Store.  
**Native app path:** `native/` (Expo).

---

## 1. Top 5 security checks

### 1. Secrets & credentials — **PASS**

- **Check:** No API keys, passwords, or tokens in source or config.
- **Result:** Grep for `apiKey`, `API_KEY`, `secret`, `password`, `token`, `auth` found no app code; only public business URLs and contact info in `lib/constants.ts` (booking URL, phone, email, social links). No `.env` or `process.env` usage in app code.
- **Action:** None. Keep any future keys in environment variables or a secrets manager, never in repo.

### 2. Network security (HTTPS / ATS) — **PASS**

- **Check:** All network traffic uses HTTPS; no downgrade to HTTP.
- **Result:**  
  - `BOOKING_URL`, `CONTACT.whatsApp`, `SOCIAL.*` are all `https://`.  
  - No `NSAppTransportSecurity` / `NSAllowsArbitraryLoads` in `app.json`, so iOS App Transport Security (ATS) is active and enforces HTTPS.  
  - WebView in Book tab loads `https://book.mylimobiz.com/...` only.
- **Action:** None. Do not add ATS exceptions unless you have a documented need and Apple approval.

### 3. Local storage & sensitive data — **PASS**

- **Check:** What is stored locally and whether it’s sensitive.
- **Result:** Only `AsyncStorage` use is in `context/ThemeContext.tsx` for key `mln-theme` (value `"light"` or `"dark"`). No PII, credentials, or payment data stored.
- **Action:** None. If you later store anything sensitive, use secure storage (e.g. Expo SecureStore).

### 4. Permissions & privacy — **PASS (minimal surface)**

- **Check:** No unnecessary permissions requested.
- **Result:** No custom `permissions` or `infoPlist` entries in `app.json`. Expo default permissions are minimal; app uses phone/email/WhatsApp via `Linking.openURL` and a WebView for booking — no camera, mic, location, or contacts.
- **Action:** Before release, confirm in Xcode (iOS) and Android build output that only expected permissions appear. If you add features (e.g. location for pickup), declare them and explain in store listings and privacy policy.

### 5. Data handling & user input — **NEEDS ONE FIX**

- **Check:** No misleading claims; user data not sent without consent.
- **Result:**  
  - Contact screen: form shows “Send Message” and toast “Message sent / We’ll get back to you shortly,” but the app does **not** send the message anywhere (no backend call). That can be seen as misleading during review.  
  - **Fix applied:** Contact form now opens the device email client with recipient and optional body so “sending” is real (user sends via their mail app). No data is sent by the app without the user’s action.

---

## 2. Apple App Store requirements (summary)

Use this as a pre-submission checklist. Official source: [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and [Submitting](https://developer.apple.com/app-store/submitting/).

| Requirement | Status / action |
|-------------|------------------|
| **Safety** | No UGC; no report/block needed. Content is static + WebView (booking). |
| **Performance** | Test on real devices; no placeholder-only flows. Fix: Contact “Message sent” → real email (see above). |
| **Business** | No in-app purchases in app; no “Restore” needed. |
| **Design** | Native iOS (Expo/RN). Ensure all copy and screens match the build you submit. |
| **Legal / Privacy** | **Required:** Privacy policy URL and in-app disclosure if you collect or share data. |
| **App metadata** | Name, subtitle, description, screenshots, icon, age rating. |
| **Signing & build** | Apple Developer account; signing in Xcode or EAS (`eas build --platform ios`). |
| **SDK** | As of 2026, iOS 26 SDK may be required; build with current Xcode for your target OS. |

**Actions for Apple**

1. Add a **privacy policy** (URL) and link it in App Store Connect and in the app (e.g. Contact or About).
2. In App Store Connect: complete **App Privacy** (data types and usage).
3. Provide **demo / review notes** if the app has login or restricted flows (e.g. test booking link or credentials if reviewers need them).
4. Ensure **screenshots and description** match the submitted build (no placeholder text).

---

## 3. Google Play Store requirements (summary)

Use this as a pre-submission checklist. Official source: [Play Console Help](https://support.google.com/googleplay/android-developer).

| Requirement | Status / action |
|-------------|------------------|
| **Developer account** | Google Play Developer account (one-time fee). |
| **Play App Signing** | Mandatory; use when uploading the first bundle. |
| **Target SDK** | Target Android 14 (API 34) or higher. Expo 54 defaults are sufficient; confirm in build. |
| **App bundle** | Upload AAB (e.g. `eas build --platform android`). |
| **Privacy policy** | **Required:** Hosted URL; complete **Data safety** section in Play Console. |
| **Content rating** | Complete questionnaire in Play Console. |
| **Store listing** | Short/long description, graphics, screenshots per device types. |
| **No placeholder content** | All user-facing text and behavior must be final (contact flow fixed as above). |

**Actions for Google**

1. Add a **privacy policy** URL and fill **Data safety** (what data you collect/share, if any).
2. Confirm **targetSdkVersion** in build output is 34+ (Expo 54 default is acceptable).
3. Test on **multiple devices/API levels** before submission.
4. Prepare **screenshots and assets** per Play’s size/format rules.

---

## 4. Privacy policy (both stores)

Both stores require a **public privacy policy** that covers:

- Who you are (Miami Limo Network / your legal entity).
- What data the app collects (e.g. theme preference only, or none if you prefer to describe it that way).
- What data the booking WebView or third-party sites collect (link to their policies, e.g. book.mylimobiz.com).
- How users can contact you (e.g. email from `lib/constants.ts`).
- If you later add analytics, crash reporting, or sign-in, update the policy and store privacy forms.

Until you have a backend, the app only stores theme; the booking flow is in a third-party WebView — your policy can state that clearly.

---

## 5. Quick action summary

| Priority | Item | Owner |
|----------|------|--------|
| Done | Contact form: open email client instead of fake “Message sent” | Dev |
| Required | Publish privacy policy URL; add to app and store listings | You |
| Required | Apple: App Privacy + metadata + screenshots in App Store Connect | You |
| Required | Google: Data safety + content rating + store listing | You |
| Recommended | EAS: add `eas.json` and run `eas build` for both platforms | Dev |
| Recommended | Test on real iOS and Android devices before submit | You |

---

**Bottom line:** The app passes the five security checks above. For store submission, add a privacy policy, complete store metadata and privacy forms for both Apple and Google, and use the updated contact flow (email client) so the app is fully ready for review.

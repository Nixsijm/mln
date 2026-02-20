# Miami Limo Network — React Native (Expo)

Native iOS and Android app for Miami Limo Network. Built with Expo and React Navigation; replicates the web app’s screens and flows.

## Run locally

```bash
npm install
npm start
```

Then press `i` for iOS simulator or `a` for Android emulator, or scan the QR code with Expo Go.

## Scripts

- `npm start` — Start Expo dev server
- `npm run ios` — Run on iOS
- `npm run android` — Run on Android
- `npm run web` — Run in web browser

## Store builds

- **iOS:** Set up signing in Xcode (`npx expo run:ios` or open `ios/` in Xcode after prebuild). For EAS: `eas build --platform ios`.
- **Android:** `npx expo run:android` or `eas build --platform android`.

App ID: `com.miamilimonetwork.app`  
Display name: **Miami Limo Network**

## Structure

- `app/(tabs)/` — Bottom tabs: Home, Fleet, Services, Book, Contact
- `lib/data.ts` — Services and fleet data
- `lib/constants.ts` — Contact info, booking URL
- `context/ThemeContext.tsx` — Light/dark theme with AsyncStorage

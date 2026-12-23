# TutorHub — IT313 Performance Innovative Task

TutorHub is a campus peer-tutoring app where students can search tutoring sessions, view session details, book a tutor, check schedule conflicts, manage bookings and set a profile photo.

## Run in VS Code

1. Install **Node.js LTS** and the **Expo Go** app on your Android phone.
2. Extract this ZIP file.
3. In VS Code, open the folder `IT313_Ontario_Francismie_TutorHub` (the folder containing `package.json`).
4. Open **Terminal → New Terminal**.
5. Run:

   ```bash
   npm install
   npx expo start -c
   ```

6. Scan the QR code using Expo Go. Press `a` in the terminal if you have an Android emulator.

The project runs in **local demo mode** without Supabase credentials. Use any valid-looking email address and a password with at least 6 characters to enter. Demo bookings are saved locally on the device.

## Enable Supabase (required for the final cloud-backed submission)

1. Create your own Supabase project.
2. Open `supabase/schema.sql` and run it in the Supabase SQL Editor. Check the session coordinates and change them to the actual room locations on your campus before testing check-in.
3. Copy `.env.example` to `.env`.
4. Fill in your Supabase project URL and publishable/anon key:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_KEY
   ```

5. Restart Expo with `npx expo start -c`.

Never put a Supabase service-role key in the app or commit `.env`. The SQL enables RLS and includes select/insert/update/delete policies so authenticated users can access only their own booking rows.

## Main features in this starter

- Session list, subject/tutor search, category chips, refresh and empty state.
- Session cards with subject initial, category, schedule, description and Booked/Conflict labels.
- Session details and booking form with 10-digit student ID and 5-character topic validation.
- Required same-day overlapping schedule conflict check; touching times do not conflict. Booking requires a second confirmation when a conflict exists.
- My Bookings list, cancel confirmation and tab badge.
- Profile photo selection and camera capture, persisted profile photo URI.
- Location check-in within 200 metres and a local reminder notification.
- Auth context, Zustand persisted filters, TanStack Query hooks, Supabase services and local demo fallback.
- Unit tests for filtering, conflict detection and distance calculation.

## Commands

```bash
npm test
npx tsc --noEmit
```

## Android preview APK

After configuring an Expo account and EAS:

```bash
npm install --global eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

## Important PIT items you still need to complete yourself

This is a runnable project starter, not evidence that the entire 100-point PIT has already been completed. Before submission, verify every F1–F22 requirement against your instructor's PDF. In particular, configure and test your own Supabase project with two accounts, confirm real campus room coordinates, add/verify the remaining required component and mocked screen tests, add your own icon/adaptive icon/splash assets, run the APK on a phone, prepare screenshots, document a real debugging story, and create the public GitHub repository with at least 25 meaningful commits. Record the required edited video (maximum 20 minutes) with your face visible while you code. Do not claim to have completed work you have not personally tested or recorded.

## Suggested original enhancement

The app marks booked sessions that overlap with another booking and lets the student explicitly choose whether to proceed. You can add a second enhancement such as nearest-first sorting or day-grouped bookings and describe the implementation in your README.

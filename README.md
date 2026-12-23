TutorHub – IT313 Performance Innovative Task

About the Project

TutorHub is a mobile application that I developed for my IT313 Performance Innovative Task. The main purpose of this app is to help students find and book tutoring sessions with other students on campus.

Through this app, students can view available tutoring sessions, check the tutor's details and schedule, book sessions, and manage their bookings. I also added features like schedule conflict checking and profile photo selection to make the app more useful and convenient.

Technologies Used

- React Native
- Expo
- TypeScript
- Supabase
- Zustand
- TanStack Query

How to Run the Project

To run TutorHub on your computer, follow these steps:

1. Install Node.js.
2. Download or clone this repository.
3. Open the project folder in VS Code.
4. Open the terminal.
5. Run these commands:

```bash
npm install
npx expo start -c
```

6. Open Expo Go on your Android phone.
7. Scan the QR code displayed in the terminal.

Supabase Setup

I used Supabase to connect the application to a cloud database.

To set up the database:

1. Create a Supabase project.
2. Open the `supabase/schema.sql` file.
3. Copy the SQL code and run it in the Supabase SQL Editor.
4. Create a `.env` file in the project folder.
5. Add your Supabase project URL and publishable key.

```env
EXPO_PUBLIC_SUPABASE_URL=https://jtuyreydxmgxlwoufetp.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_TgGDx8CzxmEcwEjgiFYiFQ_Vq2a31R

6. Save the file and restart the Expo server.



Features of TutorHub

These are the main features that I included in my application:

- Students can view available tutoring sessions.
- Search sessions by subject or tutor.
- View the details and schedule of each session.
- Book a tutoring session.
- Check schedule conflicts before confirming a booking.
- View and manage booked sessions.
- Cancel a booking with confirmation.
- View profile information and select a profile photo.
- Check in to a session using location.
- Receive a local reminder notification.

Testing

I also tested the application to check if its main functions were working properly.

The following checks were completed:

- Unit tests: 11 tests passed.
- TypeScript check using `npx tsc --noEmit`: no errors.
- Android APK was successfully built using EAS.
- Installed and tested the APK on an Android phone.
- Tested the registration, login, sessions, booking, profile, and logout features.

Commands Used for Testing

```bash
npm test
npx tsc --noEmit
```

Android APK

I used Expo Application Services (EAS) to build the Android APK.

Command used:

```bash
eas build --platform android --profile preview
```

The APK was successfully generated and installed on my Android phone for testing.

 My Additional Feature

One feature I added is the schedule conflict checker. It checks if a student already has another booking at the same time. If there is an overlapping schedule, the app informs the student before proceeding with the booking.

I added this feature to help students avoid having two tutoring sessions scheduled at the same time.

## Developer

Name: Francismie P. Ontario  
Course: BSIT-3A 
Project: TutorHub  
Subject: IT313
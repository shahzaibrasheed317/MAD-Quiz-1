# Readify (E-Book) — Expo Go App

A React Native & Expo mobile application for discovering, saving, and submitting books with **Expo Router**, **Open Library API**, **AsyncStorage**, and **Firebase Firestore**.

## Features

- **Home — Firebase Book Submission (`src/app/index.tsx`)**:
  - Displays student info (`Muhammad Shahzaib Rasheed`, `Roll No: 2025(S)-ADP-CS-02`).
  - Interactive **Submit a Book** form (Book Title, Author Name, Category chips, and optional Notes) that validates input and stores entries directly in **Firebase Firestore** (`books` collection) with an inline confirmation banner and Document ID.
- **Explore — Open Library Search (`src/app/explore.tsx`)**:
  - Searches books live from the [Open Library Search API](https://openlibrary.org/developers/api) via `axios`.
  - Tappable category cards (*Fiction*, *Self Development*, *Mystery*, *History*), loading/error/retry states, and **Save to My Books** with duplicate protection.
- **My Books — Local CRUD Library (`src/app/books.tsx`)**:
  - Full Create, Read, Update, and Delete (CRUD) book management backed by `AsyncStorage` (`@readify_books_v1`).
  - Live search across title, author, and category, plus horizontal category filter pills (`ALL`, `FICTION`, `SELF DEVELOPMENT`, `MYSTERY`, `HISTORY`).
- **Custom Floating Tab Bar & Adaptive Theme**:
  - Custom bottom navigation bar (`src/components/app-tabs.tsx`) and automatic light/dark mode support (`src/constants/theme.ts`).

## Tech Stack

- **Framework**: [Expo SDK 58](https://expo.dev/) (`~58.1.1`) & [React Native](https://reactnative.dev/) (`0.88.1`)
- **UI Library**: [React 19](https://react.dev/) (`19.3.0`) with React Compiler enabled
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (`~58.0.34`) with typed routes
- **Language**: [TypeScript](https://www.typescriptlang.org/) (`~6.0.3`)
- **Backend & Storage**: [Firebase Firestore](https://firebase.google.com/docs/firestore) (`firebase ^13.4.0`) & `@react-native-async-storage/async-storage`
- **Networking**: [Axios](https://axios-http.com/) (`^1.21.0`)

## Project Structure

```text
E-Book/
├── assets/
│   ├── expo.icon/
│   └── images/
├── src/
│   ├── app/
│   │   ├── _layout.tsx        # Root theme provider & tab layout
│   │   ├── index.tsx          # Home screen (Firebase submission form)
│   │   ├── explore.tsx        # Open Library API search & save
│   │   └── books.tsx          # Local AsyncStorage CRUD library
│   ├── components/
│   │   ├── app-tabs.tsx       # Custom floating bottom tab bar
│   │   ├── themed-text.tsx
│   │   ├── themed-view.tsx
│   │   └── ui/
│   ├── config/
│   │   └── firebase.ts        # Firebase & Firestore initialization via .env
│   ├── constants/
│   │   └── theme.ts
│   └── hooks/
├── .env.example               # Template for Expo Firebase env variables
├── app.json
├── eas.json
├── package.json
└── tsconfig.json
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase project keys:

```bash
cp .env.example .env
```

Required variables:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 3. Run with Expo Go

```bash
npx expo start
```

Scan the QR code using the **Expo Go** app on Android or iOS, or run directly on a target platform:

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS |
| `npm run web` | Launch the web preview |
| `npm run lint` | Run Expo ESLint checks |

## Author

- **Muhammad Shahzaib Rasheed** — Roll No: `2025(S)-ADP-CS-02`

# CampusPulse Mobile Conversion

This workspace now contains:

- `mobile-app/`: React Native (Expo) frontend converted from your HTML screens.
- `backend/`: Dummy Express API for development until real backend work begins.
- Original HTML files are kept untouched for reference.

## Screen Mapping

- `login.html` -> `mobile-app/src/screens/LoginScreen.js`
- `daily_challenge.html` -> `mobile-app/src/screens/DailyChallengeScreen.js`
- `challenge_detail.html` -> `mobile-app/src/screens/ChallengeDetailScreen.js`
- `leaderboard.html` -> `mobile-app/src/screens/LeaderboardScreen.js`
- `campus_events.html` -> `mobile-app/src/screens/EventsScreen.js`

## 1) Run Dummy Backend

```bash
cd backend
npm install
npm run dev
```

Backend URL: `http://localhost:4000`

Health check:

```bash
curl http://localhost:4000/api/health
```

## 2) Run Mobile App

```bash
cd mobile-app
npm install
npm start
```

Then open in Expo Go or emulator.

### Android Emulator Note

The app uses `http://10.0.2.2:4000` on Android by default for local backend access.

### iOS Simulator Note

The app uses `http://localhost:4000` on iOS.

## API Endpoints (Dummy)

- `POST /api/auth/login`
- `GET /api/dashboard`
- `GET /api/events`
- `GET /api/leaderboard`
- `GET /api/challenges/daily`
- `POST /api/challenges/daily/submit`

## Next Backend Phase

When you start real backend work, keep these routes and replace static data with DB and auth logic so the frontend needs minimal changes.

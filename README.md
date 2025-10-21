# RN CRUD (Redux + Validation + Tests)

Simple React Native CRUD app that uses **Redux Toolkit** and fetches employees from `https://dummy.restapiexample.com/`.  
UI mirrors the provided screenshots: list, add/update forms (as modals), and a delete confirmation dialog.

## Features
- Redux Toolkit store/slice with async thunks (fetch/add/update/delete)
- Dummy REST API integration
- Add & Update in a single **modal** with basic validation (name ≥ 3 chars, salary > 0, age 18–65)
- Unit tests for reducer & validation (Jest + Testing Library setup)
- RN 0.72.17 for compatibility with RN CLI projects

## Screens
- `EmployeeListScreen` – shows list, Add button, Edit/Delete buttons
- `EmployeeFormModal` – used for Add & Update
- `ConfirmDialog` – delete confirmation

## Getting Started

> Prereqs: React Native CLI environment (Android Studio or Xcode), Node 18+, JDK 17 for Android.

```bash
# 1) Install deps
npm i

# 2) Start the Metro bundler
npm run start

# 3) Run on Android (device/emulator)
npm run android

# 4) Or run on iOS (Mac)
npm run ios
```

> The public API is rate-limited. If you hit `429`, pull-to-refresh later or try again. The app keeps the local Redux state so you can still test flows.

## Run Tests
```bash
npm test
```

## Folder Structure
```
src/
  api/dummyApi.js
  store.js
  utils/validation.js
  features/employees/{employeeSlice.js, employeeThunks.js}
  components/{EmployeeCard.js, EmployeeFormModal.js, ConfirmDialog.js}
  screens/EmployeeListScreen.js
```

## Notes
- The API sometimes returns created/updated objects without full fields; we normalize and fall back to form values so UI is responsive.
- Styling intentionally matches the screenshots (grays + orange delete).

## Publish to GitHub
1. Create a repo and push:
```bash
git init
git add .
git commit -m "RN CRUD with Redux, validation, and tests"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
2. In your README (this file), keep the install steps above.

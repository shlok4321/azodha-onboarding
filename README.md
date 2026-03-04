# Onboarding App

A multi-step onboarding flow built with React, TypeScript, Redux, and Formik.

## Getting Started

### Prerequisites
- Node.js >= 14
- npm >= 6

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Login Credentials

Use these credentials on the login page:
- **Username:** `user123`
- **Password:** `password123`

## Features

- **Login Page** – Basic credential validation (no API calls)
- **Step 1: Personal Profile** – Name, age, email, profile picture upload
- **Step 2: Favorite Songs** – Dynamic song list using Formik FieldArray
- **Step 3: Payment Info** – Card number, expiry date, CVV (demo only)
- **Step 4: Success** – Completion confirmation
- **Home Page** – Welcome screen after onboarding

## State Management

- Redux is used for global state management across all steps
- `localStorage` persists state so users can resume where they left off
- On return visit after completing onboarding, users are taken directly to the Home page

## Project Structure

```
src/
  pages/
    LoginPage.tsx
    Step1Profile.tsx
    Step2Songs.tsx
    Step3Payment.tsx
    Step4Success.tsx
    HomePage.tsx
  components/
    OnboardingLayout.tsx
    StepIndicator.tsx
  redux/
    actions.ts
    reducer.ts
    store.ts
  types/
    index.ts
  App.tsx
  index.tsx
```

## Tech Stack

- React 18
- TypeScript
- Redux (basic, no Redux Toolkit)
- Formik + Yup
- localStorage for persistence

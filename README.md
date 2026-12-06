# Campus Café

A small university cafe website/app built with **Expo Router** (React Native). Runs on phone (Expo Go) and as a website.
Made for CSI-513 Assignment 1.

## Run
```bash
npm install
npx expo start      # press "w" for web
```

## Supabase menu configuration
The menu and categories load from the existing Supabase `menu_items` and `categories` tables.
Copy `.env.example` to `.env.local` and set `EXPO_PUBLIC_SUPABASE_URL` to the project URL
(without `/rest/v1`) and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the publishable key.
`.env.local` is ignored by Git. Supabase publishable keys are intended for client apps and
are included in web bundles; never use a service-role key in the app, and keep read access
restricted with Supabase Row Level Security policies.

## Build the website
```bash
npm run build:web   # output in /dist (deploy to Vercel or Netlify)
```

## Project documents
Everything about the project plan is in the [`docs`](./docs) folder:

- [SCOPE.md](./docs/SCOPE.md) - what we build and what we do not
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md) - folders, components, state, data flow
- [DOCUMENTATION.md](./docs/DOCUMENTATION.md) - run, deploy, phase log, viva questions, recommendations
- [PART_B_ANSWERS.md](./docs/PART_B_ANSWERS.md) - database table and answers for Part B

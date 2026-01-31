# Screenshots

![Login Screen](public/LoginScreen.png)

![Dashboard Screen](public/DashboardScreen.png)

# React + TypeScript + Vite

A minimal React template with **Supabase Auth** and a dashboard shell: fixed title bar, fixed sidebar on desktop, and a collapsible sidebar with hamburger on mobile. Uses React Router, protected routes, and email/password sign-in.

---

## Prerequisites

- **Node.js** 20.19+ or 22.12+ (for Vite). The project includes an `.nvmrc`; run `nvm use` or `nvm install` if you use nvm.
- A **Supabase** project (see below).

---

## 1. Supabase setup (do this first)

You need a Supabase project and its API keys before the app can sign in or out.

### 1.1 Create an account and project

1. Go to [supabase.com](https://supabase.com) and sign in or create an account.
2. Click **New project**.
3. Choose an organization, name, database password, and region. Wait for the project to be created.

### 1.2 Get your API keys

1. In the Supabase dashboard, open your project.
2. Go to **Settings** → **API**.
3. Copy:
   - **Project URL**
   - **anon public** key (under "Project API keys")

Keep these for the `.env` file in the next section.

### 1.3 Enable Email auth

1. Go to **Authentication** → **Providers**.
2. Ensure **Email** is enabled (it usually is by default).

### 1.4 (Optional) Create a test user

To sign in right away:

1. Go to **Authentication** → **Users**.
2. Click **Add user** → **Create new user**.
3. Enter an email and password and confirm.

---

## 2. Install and run

### 2.1 Clone and install

```bash
git clone <your-repo-url>
cd react-template-1
nvm use          # or: nvm install   (use Node from .nvmrc)
npm install
```

### 2.2 Configure environment variables

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and set:

   - `VITE_SUPABASE_URL` = your **Project URL** from Supabase  
   - `VITE_SUPABASE_ANON_KEY` = your **anon public** key from Supabase  

   Both must be set; the app will not work without them.

### 2.3 Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/). You should be redirected to the login page. Sign in with your Supabase user (or one you created in **Authentication → Users**).

---

## Scripts

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Start dev server (Vite)        |
| `npm run build`| Type-check and production build|
| `npm run preview` | Preview production build   |
| `npm run lint` | Run ESLint                     |

---

## Project structure

```
src/
├── core/
│   ├── config/
│   │   └── supabase.ts    # Supabase client (reads VITE_* from .env)
│   └── services/
│       └── auth.tsx       # AuthProvider, useAuth, signIn/signOut
├── features/
│   ├── auth/login/        # Login page
│   ├── about/             # About page
│   ├── dashboard/         # Dashboard page
│   └── shell/             # App shell (header, sidebar, footer)
├── App.tsx                # Routes, ProtectedRoute, AuthProvider
└── main.tsx
```

- **Auth:** `AuthProvider` in `App`; `useAuth()` for `user`, `isAuthenticated`, `signIn`, `signOut`.
- **Env:** Vite exposes only variables prefixed with `VITE_`. Use `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

---

## Before you push to GitHub

1. **Never commit `.env`**  
   It is in `.gitignore`. Before your first push, run:
   ```bash
   git status
   ```
   and confirm `.env` does **not** appear. If it does, do **not** add or commit it.

2. **Do not commit `dist/`**  
   The build output is in `.gitignore`. If `dist` was ever committed in the past, remove it from the index and from the tree:
   ```bash
   git rm -r --cached dist 2>/dev/null; rm -rf dist
   ```

3. **No secrets in source**  
   The app reads Supabase credentials from `import.meta.env.VITE_*` (i.e. from `.env` at build/dev). There should be no Supabase URL or anon key hardcoded in `src/`.

4. **(Optional) Use as a template**  
   In your GitHub repo: **Settings** → check **Template repository**. Others can then use **Use this template** → **Create a new repository**.

---

## Troubleshooting

- **Login doesn’t work / “Invalid API key”**  
  - Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` match **Settings → API** in the Supabase dashboard.  
  - Restart the dev server after changing `.env`.

- **`Vite requires Node.js version 20.19+ or 22.12+`**  
  Run `nvm use` or `nvm install` so the Node version from `.nvmrc` is active, then run `npm install` and `npm run dev` again.

- **Supabase project paused**  
  The free tier may pause projects after inactivity. In the Supabase dashboard, use **Restore project** and wait for it to come back.

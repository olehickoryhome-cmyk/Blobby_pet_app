# Bloopy — Pet Companion Prototype

This is a deployable version of the Blobby pet prototype, ready to push to Vercel.

## Important: about saved data

The app was originally built and tested inside Claude's chat preview, which has
its own built-in storage system. That system doesn't exist in a real browser,
so this project includes `src/storage-polyfill.js`, which recreates it using
the browser's localStorage.

**What this means in practice:**
- Points, streak, quests, and sound setting: work correctly, saved per-device.
- The demo leaderboard and "family sharing" code: only sync within the *same
  browser* (e.g. two tabs on one device). Two different people on two
  different phones will NOT see each other's data yet — that requires a real
  backend (Firebase, Supabase, or similar), which is a good next step once
  you're past this testing stage.

## How to deploy to Vercel (no coding needed)

**Option A — GitHub + Vercel (recommended)**
1. Go to [github.com](https://github.com) and create a free account if you
   don't have one.
2. Create a new repository (the "+" button → "New repository"). Name it
   anything, e.g. `bloopy-pet`.
3. On the new repo's page, click "uploading an existing file" and drag in
   every file and folder from this project (keep the folder structure —
   `src/App.jsx`, `src/main.jsx`, etc.).
4. Commit the files.
5. Go to [vercel.com](https://vercel.com), sign up (you can sign up directly
   with your GitHub account), click "Add New… → Project", and select the
   repo you just created.
6. Vercel will auto-detect it's a Vite project. Just click "Deploy."
7. In a minute or two, you'll get a real link like
   `https://bloopy-pet.vercel.app` that you can share with anyone.

**Option B — Vercel CLI** (if you're comfortable with a terminal)
```
npm install -g vercel
cd bloopy-app
npm install
vercel
```
Follow the prompts — it will give you a live URL when it finishes.

## Running it locally first (optional)

If you want to preview it on your own computer before deploying:
```
npm install
npm run dev
```
Then open the local address it prints (usually `http://localhost:5173`).

# PrepVault — Placement Notes

A React website for VLSI placement notes, PYQs, and company-wise papers.
Built by **Ritesh Kumar** (NIT Patna · IIT Bombay).

## Run on Ubuntu

```bash
# 1. Go into the folder
cd prepvault

# 2. Install dependencies (one time)
npm install

# 3. Start the dev server
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build      # output goes to dist/
npm run preview    # preview the production build
```

## Test logins (frontend demo)
- Any email + password works.
- Email starting with **admin@** → admin (can upload + download).
- Any other email → student (read only).

## Project structure
```
src/
  App.jsx              # screen routing (landing / auth / app)
  main.jsx             # entry
  pages/
    Landing.jsx        # home page
    Auth.jsx           # login / signup
    Dashboard.jsx      # main app (sidebar, cards, search)
  components/
    Reader.jsx         # protected document reader
    UploadModal.jsx    # admin upload form
    Toast.jsx          # notifications
  data/
    content.js         # all notes, PYQs, companies (edit content here)
    owner.js           # your name / education info
    backend.js         # BACKEND HOOKS — connect Firebase/Node here
  styles/
    index.css          # all styling
```

## Add or edit notes
Open `src/data/content.js` and edit the `NOTES`, `PYQ`, or `COMPANY_PAPERS` arrays.

## Connect a backend later
Open `src/data/backend.js` and fill in the four functions:
`handleLogin`, `handleSignup`, `uploadNote`, `getDownloadUrl`.

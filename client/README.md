# Note Keeper: Client

React frontend for Note Keeper, built with Vite.

## Setup

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

Create a `.env` file in `client/` with the backend URL:

```
VITE_API_URL=http://localhost:3000
```

Only variables starting with `VITE_` are available in the code, through `import.meta.env.VITE_API_URL`.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Starts the dev server                |
| `npm run build`   | Builds the production files to `dist/` |
| `npm run preview` | Serves the built `dist/` locally     |
| `npm run lint`    | Checks the code with oxlint          |

## Packages

- **react, react-dom**: the UI library
- **@mui/material, @mui/icons-material**: prebuilt components and icons
- **@emotion/react, @emotion/styled**: styling engine that MUI needs
- **axios**: makes HTTP requests to the backend
- **vite**: dev server and build tool
- **oxlint**: linter

## Folder structure

```
client/
├── public/            # static files served as-is (favicon, etc.)
├── src/
│   ├── components/    # UI pieces: Header, Footer, Note, CreateArea
│   ├── services/      # functions that call the backend API
│   ├── App.jsx        # top-level component, holds the notes state
│   ├── main.jsx       # entry point, mounts <App /> into the page
│   └── index.css      # global styles
├── index.html         # page shell; loads the font and src/main.jsx
├── vite.config.js     # Vite settings
├── .oxlintrc.json     # lint rules
├── .env               # backend URL (not committed)
└── package.json       # packages and scripts
```

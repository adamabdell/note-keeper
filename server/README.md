# Note Keeper: Server

Node + Express backend for Note Keeper, using PostgreSQL to store notes.

## Setup

```bash
cd server
npm install
npm run dev
```

The server runs at `http://localhost:3000`. Check that it's running at `http://localhost:3000/api/health`.

Create a `.env` file in `server/`:

```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=note_keeper
```

`.env` holds secrets. Never commit it.

## Scripts

| Command       | What it does                                       |
| ------------- | -------------------------------------------------- |
| `npm run dev` | Starts the server with nodemon (restarts on save)  |
| `npm start`   | Starts the server with node (for production)       |

## Packages

- **express**: web server and routing
- **cors**: lets the React app (a different port) call this server
- **dotenv**: loads variables from `.env` into `process.env`
- **pg**: connects to PostgreSQL
- **nodemon** (dev only): restarts the server when files change

`"type": "module"` in `package.json` enables `import`/`export`. Local imports need the `.js` extension, for example `./routes/noteRoutes.js`.

## Folder structure

```
server/
├── routes/         # maps URLs + methods to controller functions
├── controllers/    # handles the request: reads input, calls models, sends the response
├── models/         # database queries (no req/res here)
├── db/             # database connection, shared by the models
├── index.js        # entry point: sets up Express, middleware, routes, starts the server
├── .env            # secrets and config (not committed)
└── package.json    # packages and scripts
```

## Request flow

```
request → routes → controller → model → db
                        ↓
                    response
```

Example: `DELETE /api/notes/5` → the route sends it to `deleteNote` → the controller reads `id = 5` → the model deletes that row → the controller replies `204`.

## What each layer is responsible for

| Layer | Its job | Knows about | Does not know about |
| --- | --- | --- | --- |
| **routes** | Match a method + URL to a controller function | URLs, HTTP methods | Request data, SQL |
| **controllers** | Read and validate the request, call the model, choose the status code, send the response | `req`, `res`, status codes | SQL, how data is stored |
| **models** | Run SQL and return plain data | Tables, queries | `req`, `res`, HTTP |
| **db** | Create and share the Postgres connection pool | Connection settings from `.env` | Queries, HTTP |

Rules of thumb:
- Pass **plain values** down (`insertNote(title, content)`), never `req`. The model then works from anywhere: a controller, a script, a test.
- Only controllers touch `res`. Every request must end with a response (`res.json`, `res.status(...).json`, `res.status(204).end()`), or the request hangs.
- Validate in the controller **before** calling the model, and reply `400` for bad input.
- Use `RETURNING *` on INSERT/UPDATE so the model can return the saved row (with its new `id`).

### Example: adding a note

`POST /api/notes` with body `{ "title": "...", "content": "..." }`

1. **routes**: `router.post("/", addNote)` sends the request to the controller.
2. **controller**: `addNote` reads `title` and `content` from `req.body`. If `content` is empty it replies `400`. Otherwise it calls `insertNote(title, content)` and replies `201` with the saved note.
3. **model**: `insertNote` runs `INSERT ... RETURNING *` and returns the new row.
4. **db**: the shared pool sends the query to Postgres.

The client then adds the returned note (with its database `id`) to state, so it shows up without reloading the page.

## Example: how the layers fit together

A small book list API (list books, add a book) that uses each layer. The "database" is an in-memory array, so it resets on restart.

**`db/database.js`**: the data source (later, the real database connection)

```js
const books = [
  { id: 1, title: "Dune", author: "Frank Herbert" },
];

export default books;
```

**`models/bookModel.js`**: reads and writes data

```js
import books from "../db/database.js";

export function findAllBooks() {
  return books;
}

export function insertBook(title, author) {
  const book = { id: books.length + 1, title, author };
  books.push(book);
  return book;
}
```

**`controllers/bookController.js`**: handles the request and response

```js
import { findAllBooks, insertBook } from "../models/bookModel.js";

export function listBooks(req, res) {
  res.json(findAllBooks());
}

export function addBook(req, res) {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }
  res.status(201).json(insertBook(title, author));
}
```

**`routes/bookRoutes.js`**: maps URLs to controller functions

```js
import { Router } from "express";
import { listBooks, addBook } from "../controllers/bookController.js";

const router = Router();

router.get("/", listBooks);   // GET  /api/books
router.post("/", addBook);    // POST /api/books

export default router;
```

**`index.js`**: starts the server and mounts the routes

```js
import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/books", bookRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
```

Flow for `GET /api/books`: **index.js** matches `/api/books` → **routes** sends `GET /` to `listBooks` → **controller** calls `findAllBooks` → **model** reads from **db** → the controller sends the result as JSON.

Notes:
- Express calls the controller with `req` and `res`. The JSON body is in `req.body` (this needs `express.json()`), URL values like `/:id` are in `req.params`, and `?key=value` is in `req.query`.
- `const { title, author } = req.body` expects a flat body: `{ "title": "...", "author": "..." }`.

# CLAUDE.md

Book library app: Express 5, EJS views, JSON file storage, CommonJS. User-facing docs are in `README.md`.

## Commands

```
npm install
npm run dev     # nodemon
npm start       # node
```

Serves on `http://localhost:3000` (override with the `PORT` environment variable; `.env` files are not loaded). There are no tests or linter.

## Architecture

- `server.js` - middleware, EJS setup, route mounting, API 404, error handler
- `routes/bookRoutes.js` - JSON API under `/api/books`
- `routes/pageRoutes.js` - HTML pages `/` (optional `?status=`) and `/books/:id`
- `controllers/bookController.js` - API validation and logic
- `utils/bookStore.js` - the only code that reads or writes `data/books.json`
- `middleware/errorHandler.js` - logs and returns a JSON 500 (for page routes too)
- `views/`, `public/` - server-rendered templates; `public/js/app.js` calls the API with `fetch`
- `__server-http.js` - earlier plain-`http` version, not used by the app

## API

| Method | Path | Notes |
|--------|------|-------|
| GET | `/api/books` | optional `?status=read\|unread` |
| POST | `/api/books` | `title`, `author` required; `status`, `description` optional |
| GET | `/api/books/:id` | |
| PATCH | `/api/books/:id/status` | body `{ "status": "read" \| "unread" }` |
| DELETE | `/api/books/:id` | |

Responses are `{ success, message?, count?, data? }`.

## Conventions

- Controllers are `async (req, res, next)` and pass unexpected errors to `next(error)`.
- Validate input types in the controller and return 400 with a readable `message`.
- IDs are UUID strings from `crypto.randomUUID()`; `date` is an ISO timestamp.
- Use `<%= %>` (escaped output) in views.
- 4-space indentation, double quotes, semicolons.

## Gotchas

- `writeQueue` in `bookStore.js` serialises writes only. Controllers read, modify and then save, so concurrent requests can lose updates.
- `data/books.json` is live app data; back it up or restore it after manual API testing.
- A missing data file reads as `[]`; invalid JSON throws.

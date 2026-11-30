# CLAUDE.md

Shopping cart app: Express 5, MongoDB (Mongoose), JWT auth with bcrypt, EJS views, Socket.IO, CommonJS.

## Commands

```
npm install
node seedProduct.js   # DESTRUCTIVE: deletes all products, then inserts 4 samples
npm run dev           # nodemon
npm start             # node
```

Run these from this folder, since `dotenv` loads `.env` from the current working directory. There are no tests or linter.

## Environment

Copy `.env.example` to `.env`. Never print or commit `.env` values.

| Variable | Required | Default |
|----------|----------|---------|
| `MONGO_URI` | yes | |
| `JWT_SECRET` | yes | |
| `JWT_EXPIRES_IN` | no | `1h` |
| `PORT` | no | `3000` |

A reachable MongoDB is required; the server exits if the connection fails.

## Architecture

- `server.js` - Express and Socket.IO setup, route mounting, 404 and error handlers, startup
- `config/db.js` - Mongoose connection
- `models/` - `User`, `Product`, `Cart` (one cart per user)
- `routes/`, `controllers/` - API; page routes in `routes/pageRoutes.js` query models directly
- `middleware/authMiddleware.js` - `authenticateUser`, `authorizeRoles(...roles)`
- `views/` - EJS pages wrapped by `partials/header` and `partials/footer` (`socket-test.ejs` is standalone)
- `public/js/` - one browser script per feature
- `demo/` - standalone bcrypt and JWT examples, not used by the app

## Routes

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/auth/register`, `/api/auth/login` | none |
| GET | `/api/users/profile` | user |
| GET | `/api/users/admin` | admin |
| GET | `/api/products`, `/api/products/:id` | none |
| GET | `/api/cart` | user |
| POST | `/api/cart/add` | user; `{ productId, quantity? }` |
| PATCH | `/api/cart/items/:productId` | user; `{ action: "increase" \| "decrease" }` |
| DELETE | `/api/cart/items/:productId` | user |

Pages: `/products`, `/cart`, `/login`, `/register`, `/socket-test`, `/ejs-test`. `/` returns a JSON status message.

## Auth

- The user ID is stored in the JWT `sub` claim, signed and verified with HS256.
- HTTP requests send `Authorization: Bearer <token>`. Sockets send `auth: { token }` and join the room `user:<id>`.
- The browser keeps `token` and `user` in `localStorage`, so page routes cannot know who is logged in.
- `User.password` has `select: false`; use `.select("+password")` only to verify credentials.
- New users get the `customer` role. No route creates an admin.

## Conventions

- Controllers are `async (req, res, next)`, return `{ success, message?, data? }` (auth returns `user` and `token`), and pass unexpected errors to `next(error)`.
- Validate input and ObjectIds before querying.
- Build dynamic DOM with `textContent` and `createElement`; use `<%= %>` in views.
- Prices are in INR.
- 4-space indentation (parts of `server.js` use 2), double quotes, semicolons.

## Gotchas

- `GET /api/cart` returns `{ items (with subtotal), totalItems, totalPrice }`, while add, update and delete return the raw populated cart document. The frontend reloads the cart after each change.
- Stock is checked when adding or increasing, but never reserved or decremented.
- `GET /api/cart` removes items whose product was deleted. Reseeding changes product IDs, so it empties existing carts this way.
- Socket.IO CORS allows any origin (`*`).
- `socket.io-client` is listed in dependencies but the browser loads the client from `/socket.io/socket.io.js`.

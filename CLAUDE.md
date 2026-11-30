# CLAUDE.md

Node.js learning workspace: standalone practice scripts plus two Express apps. It is a git repository, with `origin` at https://github.com/devvashisht/nodejsBasic (branch `main`).

## Layout

| Path | Contents |
|------|----------|
| `book-library/` | Express + EJS app with JSON file storage. See `book-library/CLAUDE.md`. |
| `shopping-cart/` | Express + MongoDB + JWT + Socket.IO app. See `shopping-cart/CLAUDE.md`. |
| `first.js` | Timers and process globals |
| `globalObject/` | `fs`, `os`, `path` examples |
| `Asynchronous-programming/` | Sync vs async file reads, promises, async/await |
| `custom-module/` | CommonJS exports and `require` |
| `event-emitter/` | `events.EventEmitter` |
| `file-json/` | Reading and writing JSON files |
| `json/` | Empty |

## Running the practice scripts

There is no build, test or lint setup. Run scripts with `node` **from this root folder**:

```
node first.js
node globalObject/fileSystem.js
node custom-module/app,js
```

Several scripts use paths relative to the current working directory, so the folder you run them from matters:

- `globalObject/fileSystem.js` overwrites `./message.txt`; both file-read scripts in `Asynchronous-programming/` read it.
- `file-json/file-json-write.js` writes `./books.json` (root), while `file-json/file-json-read.js` reads `file-json/books.json` (resolved with `__dirname`).

`custom-module/app,js` has a comma in its filename. Use that exact name unless asked to rename it.

`globalObject/path.js` only builds and prints a path; the file it names does not need to exist.

## Conventions

- CommonJS (`require` / `module.exports`).
- Double quotes and semicolons.
- Keep examples small and self-contained, one concept per file.
- Each app has its own `package.json` and dependencies; run `npm install` and npm scripts inside the app folder. The root `package.json` only declares `ejs`.

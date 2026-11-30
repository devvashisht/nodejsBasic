
const path = require("path");

const filePath = path.join(
    __dirname,
    "data",
    "books.json"
);

console.log("FULL PATH ---------- ",filePath);

console.log("FILE NAME--------",path.basename(filePath));

console.log("EXTENSION NAME-------------",path.extname(filePath));


const fs = require("fs");

// Create a file
fs.writeFileSync(
    "message.txt",
    "Welcome to Node.js"
);

// Read the file
const data = fs.readFileSync(
    "message.txt",
    "utf8"
);

console.log(data);

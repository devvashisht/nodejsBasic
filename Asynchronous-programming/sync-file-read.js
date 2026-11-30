
const fs = require("fs");

console.log("First");

const data = fs.readFileSync(
    "message.txt",
    "utf8"
);

console.log(data);

console.log("Last");

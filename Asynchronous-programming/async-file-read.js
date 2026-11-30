
const fs = require("fs");

console.log("First");

fs.readFile(
    "message.txt",
    "utf8",
    (error, data) => {
        if (error) {
            console.log(error);
            return;
        }

        console.log(data);
    }
);

console.log("Last");

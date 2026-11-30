
const fs = require("fs");
const path = require("path");

const filePath = path.join(
    __dirname,
    "books.json"
);

async function getBooks() {
    try {
        const data = await fs.promises.readFile(
            filePath,
            "utf8"
        );

        const books = JSON.parse(data);

        console.log(books);
    } catch (error) {
        console.error("Error reading books:", error);
    }
}

getBooks();

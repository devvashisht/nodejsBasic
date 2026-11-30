
const fs = require("fs");

async function saveBooks(books) {
    try {
        await fs.promises.writeFile(
            "books.json",
            JSON.stringify(books, null, 2),
            "utf8"
        );

        console.log("Books saved successfully");
    } catch (error) {
        console.error(error);
    }
}

const books = [
    {
        id: 1,
        title: "Node.js Basics",
        author: "John",
        status: "unread"
    }
];

saveBooks(books);

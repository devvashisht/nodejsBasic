
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(
    __dirname,
    "../data/books.json"
);

let writeQueue = Promise.resolve();

// Read all books
async function getAllBooks() {
    try {
        const data = await fs.readFile(filePath, "utf8");

        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        if (error instanceof SyntaxError) {
            throw new Error("Book data file contains invalid JSON");
        }

        throw error;
    }
}

// Save all books
async function saveBooks(books) {
    const operation = writeQueue.then(async () => {
        await fs.writeFile(
            filePath,
            JSON.stringify(books, null, 2),
            "utf8"
        );
    });

    // Keep the queue usable if a write fails.
    writeQueue = operation.catch(() => {});

    return operation;
}

module.exports = {
    getAllBooks,
    saveBooks
};

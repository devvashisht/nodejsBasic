
const { randomUUID } = require("crypto");

const {
    getAllBooks,
    saveBooks
} = require("../utils/bookStore");

// GET ALL BOOKS
async function getBooks(req, res, next) {
    try {
        const { status } = req.query;

        let books = await getAllBooks();

        if (status !== undefined) {
            if (!["read", "unread"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Status must be read or unread"
                });
            }

            books = books.filter(
                book => book.status === status
            );
        }

        res.json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (error) {
        next(error);
    }
}

// GET SINGLE BOOK
async function getBook(req, res, next) {
    try {
        const books = await getAllBooks();

        const book = books.find(
            item => item.id === req.params.id
        );

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.json({
            success: true,
            data: book
        });
    } catch (error) {
        next(error);
    }
}

// CREATE BOOK
async function createBook(req, res, next) {
    try {
        const {
            title,
            author,
            status,
            description
        } = req.body;

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof author !== "string" ||
            !author.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Title and author are required"
            });
        }

        if (
            status !== undefined &&
            !["read", "unread"].includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Status must be read or unread"
            });
        }

        if (
            description !== undefined &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Description must be text"
            });
        }

        const books = await getAllBooks();

        const newBook = {
            id: randomUUID(),
            title: title.trim(),
            author: author.trim(),
            status: status || "unread",
            description: (description || "").trim(),
            date: new Date().toISOString()
        };

        books.push(newBook);

        await saveBooks(books);

        res.status(201).json({
            success: true,
            message: "Book created successfully",
            data: newBook
        });
    } catch (error) {
        next(error);
    }
}

// UPDATE BOOK STATUS
async function updateBookStatus(req, res, next) {
    try {
        const { status } = req.body;

        if (!["read", "unread"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be read or unread"
            });
        }

        const books = await getAllBooks();

        const book = books.find(
            item => item.id === req.params.id
        );

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        book.status = status;

        await saveBooks(books);

        res.json({
            success: true,
            message: "Book status updated successfully",
            data: book
        });
    } catch (error) {
        next(error);
    }
}

// DELETE BOOK
async function deleteBook(req, res, next) {
    try {
        const books = await getAllBooks();

        const index = books.findIndex(
            item => item.id === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        const deletedBook = books.splice(index, 1)[0];

        await saveBooks(books);

        res.json({
            success: true,
            message: "Book deleted successfully",
            data: deletedBook
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBookStatus,
    deleteBook
};

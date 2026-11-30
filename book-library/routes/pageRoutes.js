
const express = require("express");

const router = express.Router();

const {
    getAllBooks
} = require("../utils/bookStore");

// Home page
router.get("/", async (req, res, next) => {
    try {
        const { status } = req.query;

        let books = await getAllBooks();

        if (status && ["read", "unread"].includes(status)) {
            books = books.filter(
                book => book.status === status
            );
        }

        res.render("index", {
            books,
            selectedStatus: status || "all"
        });
    } catch (error) {
        next(error);
    }
});

// Book details page
router.get("/books/:id", async (req, res, next) => {
    try {
        const books = await getAllBooks();

        const book = books.find(
            item => item.id === req.params.id
        );

        if (!book) {
            return res.status(404).render("404");
        }

        res.render("details", { book });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

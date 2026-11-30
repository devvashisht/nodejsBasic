
const express = require("express");

const router = express.Router();

const {
    getBooks,
    getBook,
    createBook,
    updateBookStatus,
    deleteBook
} = require("../controllers/bookController");

// GET all books / filter books
router.get("/", getBooks);

// CREATE book
router.post("/", createBook);

// GET single book
router.get("/:id", getBook);

// UPDATE status
router.patch("/:id/status", updateBookStatus);

// DELETE book
router.delete("/:id", deleteBook);

module.exports = router;

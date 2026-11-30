
const express = require("express");
const path = require("path");

const bookRoutes = require("./routes/bookRoutes");
const pageRoutes = require("./routes/pageRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(express.static(
    path.join(__dirname, "public")
));

// EJS configuration
app.set("view engine", "ejs");

app.set(
    "views",
    path.join(__dirname, "views")
);

// Routes
app.use("/api/books", bookRoutes);

app.use("/", pageRoutes);

// 404 for unknown API endpoints
app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// Central error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(
        `Book Library running at http://localhost:${PORT}`
    );
});

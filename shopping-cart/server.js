
require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const jwt = require("jsonwebtoken");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const pageRoutes = require("./routes/pageRoutes");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
// Socket.IO JWT authentication middleware
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error("Authentication token missing"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // Your login controller stores the user ID in the JWT subject (sub)
    socket.data.userId = decoded.sub;

    next();
  } catch (error) {
    next(new Error("Invalid or expired token"));
  }
});

io.on("connection", async (socket) => {
  const userId = socket.data.userId;

  // Create and join the authenticated user's private room
  const userRoom = `user:${userId}`;

  await socket.join(userRoom);

  console.log(`Authenticated user connected: ${userId}`);
  console.log(`Joined private room: ${userRoom}`);

  // Send initial message from server to browser
  socket.emit(
    "server-message",
    "Hello from the Node.js server!"
  );

  // Receive message from browser
  socket.on("client-message", (message) => {
    console.log("Message received from browser:", message);

    // Respond to the same browser
    socket.emit(
      "server-message",
      "Server received: " + message
    );
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${userId}`);
  });
});

// Validate environment variables
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    throw new Error("MONGO_URI and JWT_SECRET are required");
}

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// EJS configuration
app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));
// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Shopping Cart API is running"
    });
});
// Test EJS frontend
app.get("/ejs-test", (req, res) => {
    res.render("home", {
        title: "My Shopping Store"
    });
});
app.use(express.static(path.join(__dirname, "public")));
// Authentication routes
app.use("/api/auth", authRoutes);

// Protected user routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/", pageRoutes);
// Unknown route handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});



// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// Connect database before starting server
async function startServer() {
    try {
        await connectDB();

       server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
}

startServer();


const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Register event listener
eventEmitter.on("bookAdded", (book) => {
    console.log("New book added!");
    console.log(book);
});

// Emit event
eventEmitter.emit("bookAdded", {
    title: "Node.js Guide",
    author: "John"
});

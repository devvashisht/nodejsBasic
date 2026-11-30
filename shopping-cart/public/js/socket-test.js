
// Get HTML elements first
const connectionStatus = document.getElementById("connection-status");
const sendMessageButton = document.getElementById("send-message");
const messagesList = document.getElementById("messages");

// Get JWT token from localStorage
const token = localStorage.getItem("token");

// Check whether the user is logged in
if (!token) {
  console.error("Please log in before connecting to Socket.IO");

  connectionStatus.textContent = "Please log in first";
  sendMessageButton.disabled = true;

} else {

  // Connect browser to Socket.IO server
  const socket = io({
    auth: {
      token: token,
    },
  });

  // Successful connection
  socket.on("connect", () => {
    console.log("Connected to Socket.IO server!");
    console.log("Socket ID:", socket.id);

    connectionStatus.textContent =
      "Connected! Socket ID: " + socket.id;

    sendMessageButton.disabled = false;
  });

  // Connection or authentication error
  socket.on("connect_error", (error) => {
    console.error("Socket connection failed:", error.message);

    connectionStatus.textContent =
      "Connection failed: " + error.message;

    sendMessageButton.disabled = true;
  });

  // Send message from browser to server
  sendMessageButton.addEventListener("click", () => {
    socket.emit("client-message", "Hello from the browser!");

    console.log("Message sent to server");
  });

  // Receive message from server
  socket.on("server-message", (message) => {
    console.log("Message received from server:", message);

    const li = document.createElement("li");
    li.textContent = message;

    messagesList.appendChild(li);
  });

  // Disconnection
  socket.on("disconnect", (reason) => {
    console.log("Disconnected:", reason);

    connectionStatus.textContent = "Disconnected";
    sendMessageButton.disabled = true;
  });
}

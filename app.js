const express = require("express");
const socketio = require("socket.io");
const https = require("node:https");
const fs = require("node:fs");
const path = require("node:path");

const app = express();

// Load SSL certificates
const options = {
  key: fs.readFileSync("key.pem"),
  cert: fs.readFileSync("cert.pem"),
};

const server = https.createServer(options, app);
const io = socketio(server);

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("send-location", (data) => {
    console.log("Received data from client: ", data);
    // Broadcast the received data to all connected clients
    io.emit("location-update", { id: socket.id, data });

    // socket.broadcast.send(data);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
    // Broadcast the disconnection event to all connected clients
    io.emit("user-disconnected", { id: socket.id });
  });
});

app.get("/", (req, res) => {
  //   console.log("Logged from controller - Sending response");
  res.render("index");
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});

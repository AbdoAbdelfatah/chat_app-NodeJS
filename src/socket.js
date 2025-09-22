const { Server } = require("socket.io");
const Message = require("./models/messageModel");

let io;

function initSocket(server) {
  io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

     
    socket.on("join", (username) => {
      socket.join(username);
      console.log(`${username} joined`);
    });

    
    socket.on("sendMessage", async (data) => {
      const { sender, receiver, text } = data;

      const newMessage = new Message({ sender, receiver, text });
      await newMessage.save();
      io.to(receiver).emit("receiveMessage", { sender, text });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}

module.exports = { initSocket };

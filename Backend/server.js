// server.js
const app = require("./src/app");
const http = require("http");
const { Server } = require("socket.io");
const { getChatResponse } = require("./src/services/ai.service");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});
// One global memory for the bot
let chatMemory = [];

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("userMessage", async (msg) => {
    console.log("User:", msg);

    // Add user message to memory
    chatMemory.push({ role: "user", content: msg });

    // Keep only last 6 messages
    if (chatMemory.length > 6) {
      chatMemory.shift();
    }

    // Create conversation text
    const conversationText = chatMemory
      .map((m) => `${m.role === "user" ? "User" : "Bot"}: ${m.content}`)
      .join("\n");

    const aiReply = await getChatResponse(conversationText);

    // Add bot reply to memory
    chatMemory.push({ role: "bot", content: aiReply });

    socket.emit("botMessage", aiReply);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

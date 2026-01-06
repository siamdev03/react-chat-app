import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectToMongoDB from "./db/connectToMongoDB.js";
import cors from "cors";
// Routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import messageRoutes from "./routes/message.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
// ✅ MIDDLEWARE
app.use(cors({
  origin: "http://localhost:5173", // your frontend
  credentials: true, // allow cookies
}));

// ✅ Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

// ✅ Create HTTP server and attach Socket.IO
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // your frontend
    credentials: true,
  },
});

// Keep track of online users
let onlineUsers = [];

io.on("connection", (socket) => {
  console.log("New socket connected:", socket.id);

  // Listen for user login
  socket.on("user-online", (userId) => {
    if (!onlineUsers.find((u) => u.userId === userId)) {
      onlineUsers.push({ userId, socketId: socket.id });
    }
    io.emit("online-users", onlineUsers);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    onlineUsers = onlineUsers.filter((u) => u.socketId !== socket.id);
    io.emit("online-users", onlineUsers);
    console.log("Socket disconnected:", socket.id);
  });
});

// Connect to MongoDB and start server
connectToMongoDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

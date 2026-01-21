import { Server } from "socket.io";
import crypto from "crypto";
import { verifyToken } from "../utils/auth.js";

export default class SocketManager {
  constructor(httpServer) {
    this.io = new Server(httpServer, {
      cors: {
        origin: "*",
      },
    });

    this.io.use((socket, next) => {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Unauthorized"));

      try {
        const payload = verifyToken(token);
        console.log("✅ Socket JWT verified for userId:", payload);
        socket.userId = payload.userId;
        next();
      } catch {
        next(new Error("Invalid token"));
      }
    });

    this.registerEvents();
  }

  registerEvents() {
    this.io.on("connection", (socket) => {
      console.log("🔌 Socket connected:");
      console.log("   socket.id:", socket.id);
      console.log("   socket.userId (from JWT):", socket.userId);

      this.handleJoinRoom(socket);
      this.handleSendMessage(socket);
      this.handleDisconnect(socket);
    });
  }

  handleJoinRoom(socket) {
    socket.on("join-room", ({ roomId }) => {
      if (!roomId) return;

      socket.join(roomId);

      socket.to(roomId).emit("user-joined", {
        userId: socket.userId,
      });
    });
  }

  handleSendMessage(socket) {
    socket.on("send-message", ({ roomId, message }) => {
      if (!roomId || !message) return;

      const payload = {
        id: crypto.randomUUID(),
        roomId,
        message,
        senderId: socket.userId,
        createdAt: new Date().toISOString(),
      };

      this.io.to(roomId).emit("receive-message", payload);
    });
  }

  handleDisconnect(socket) {
    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected:", socket.userId, socket.id);
    });
  }

  emitToRoom(roomId, event, payload) {
    this.io.to(roomId).emit(event, payload);
  }
}

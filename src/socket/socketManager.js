import { Server } from "socket.io";

export default class SocketManager {
  constructor(httpServer) {
    this.io = new Server(httpServer, {
      cors: {
        origin: "*", // tighten in prod
      },
    });

    this.registerEvents();
  }

  registerEvents() {
    this.io.on("connection", (socket) => {
      console.log("🔌 Socket connected:", socket.id);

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
        userId: socket.id,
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
        senderId: socket.id,
        createdAt: new Date().toISOString(),
      };

      // later → persist in DB here

      this.io.to(roomId).emit("receive-message", payload);
    });
  }

  handleDisconnect(socket) {
    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected:", socket.id);
    });
  }

  // 👉 Optional: emit from services/controllers
  emitToRoom(roomId, event, payload) {
    this.io.to(roomId).emit(event, payload);
  }
}

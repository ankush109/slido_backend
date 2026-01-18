import http from "http";
import app from "./app.js";
import SocketManager from "./socket/socketManager.js";


const server = http.createServer(app);

// 👇 initialize socket layer
const socketManager = new SocketManager(server);


const PORT = 3000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
const app = express();

const PORT = 3000;

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("user Connected");
  console.log("Id", socket.id);
});

app.use(
  cors({
    origin: "http://localhost:5173/",
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

server.listen(PORT, () => {
  console.log(`App is running on the ${PORT}`);
});

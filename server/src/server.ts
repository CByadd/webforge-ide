import http from "http";
import express from "express";
import dotenv from "dotenv";
import { Socket, Server as SocketServer } from "socket.io";

const app = express();
dotenv.config();
const server = http.createServer(app);
const io = new SocketServer({
  cors: { credentials: true, origin: "*" },
});

app.get("/playground/create", (req, res) => {
  // const {react} = req.query; user wants to create a react app
  // go inside the playground folder and select a docker file (there are many different for different setup and languages (eg Dockerfile.react)
  // inside the playground there is a common file name index.js (which will acts as a server in the container) to handle socket.io realtime updates and all
  // now after selecting the docker file, we gonna build it and then run it as a container using create react app
  // then we gonna fetch all the files and source code from the container and show it to the user in the frontend
  // so user can perfrom CRUD operations on that file and it updates the container in realtime.
});

io.on("connection", (socket: Socket) => {
  console.log("user is connected");
  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

io.attach(server);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server Started At PORT:${PORT}`));

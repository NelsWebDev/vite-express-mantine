import express from "express";
import { createServer } from "http";
import ViteExpress from "vite-express";

const HTTP_PORT = process.env.HTTP_PORT || 3000;
const app = express();
const server = createServer(app);

ViteExpress.bind(app, server);

server.listen(HTTP_PORT, () => {
  console.log("Connected and listening on port " + HTTP_PORT);
});

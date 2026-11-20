// Demo internal admin portal. Old dependency versions are pinned on purpose so VulnPilot finds them.
const Handlebars = require("handlebars");
const fetch = require("node-fetch");
const WebSocket = require("ws");

const page = Handlebars.compile("<h1>{{title}}</h1><p>{{body}}</p>");

async function render(url) {
  const res = await fetch(url);
  return page(await res.json());
}

const wss = new WebSocket.Server({ port: 8081 });
wss.on("connection", (socket) => socket.send("connected"));

module.exports = { render };

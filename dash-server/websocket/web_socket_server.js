"use strict";

const WebSocket = require("ws");
const {
  Subject,
  firstValueFrom,
  merge,
  filter,
  NEVER,
  timer,
  map,
} = require("rxjs");

// Create the WebSocket server only once
const subject = new Subject();
const wss = new WebSocket.Server({ port: 3003 });
console.log("WebSocket server is listening on port 3003");

// Map to keep track of clients by IP
const clients = new Map();

wss.on("connection", (ws, req) => {
  const clientIP = req.socket.remoteAddress;
  console.log(`New connection from IP: ${clientIP}`);

  // // Check if there is already a connection from this IP
  // if (clients.has(clientIP)) {
  //   const previousWs = clients.get(clientIP);
  //   console.log(`Closing previous connection from IP: ${clientIP}`);
  //   previousWs.close();
  // } else {
  //   wss.clients.forEach((client) => {
  //     if (client.readyState === WebSocket.OPEN) {
  //       client.send(JSON.stringify({ event: "station1", data: { stage: "Clear", drinkName: "" } }));
  //       client.send(JSON.stringify({ event: "station2", data: { stage: "Clear", drinkName: "" } }));
  //     }
  //   });
  // }

  // // Store the new connection
  // ws.clientIP = clientIP;
  // clients.set(clientIP, ws);

  // Send a welcome message to the client
  ws.send(JSON.stringify({ event: "my_logs", data: { message: "" }}));

  // Handle incoming messages from the client
  ws.on("message", (message) => {
    console.log(`Received message: ${message}`);
    subject.next(message.toString());
  });

  // Handle disconnection
  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

// Function to wait for a specific message
const waitForMessageWS = (message, timeoutMilliseconds) =>
  firstValueFrom(
    merge(
      subject.pipe(
        filter((t) => {
          return t.startsWith(message);
        })
      ),
      timeoutMilliseconds === undefined
        ? NEVER
        : timer(timeoutMilliseconds).pipe(
            map(() => {
              console.log(`WebSocket Promise Timeout`);
              return 404;
            })
          )
    )
  );

module.exports = { waitForMessageWS, wss };

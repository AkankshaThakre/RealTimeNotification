const WebSocket = require('ws');


const WSS = new WebSocket.Server({ port: 3000 });

WSS.on('connection', (ws) => {
    console.log("Websocket connection has been opened");

    ws.on('message', (message) => {
        console.log(`Received the message: ${message}`);

        WSS.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        })
    });

    ws.on('close', () => {
        console.log("Connection has been disconnected");
    })
})


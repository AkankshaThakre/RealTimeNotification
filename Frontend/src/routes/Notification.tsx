import { useEffect, useState, useRef } from "react";

const Notification = () => {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);

    let wsRef = useRef(null);

    const establishWebsocketConnection = () => {
        console.log("establishWebsocketConnection");
        const ws = new WebSocket('ws://localhost:3000');

        ws.onopen = () => {
            console.log("connection has been established");
        }

        ws.onmessage = async (event: MessageEvent) => {
            const data = typeof event.data === 'string' ? event.data : await event.data.text();
            const parsedMsg = JSON.parse(data);
            console.log(`Message received: ${parsedMsg}`, parsedMsg.payload)
            setChat((prev) => [...prev, parsedMsg]);
        };

        ws.onerror = (err) => {
            console.log(`Error in websocket connection: ${err}`)
        };

        ws.onclose = () => {
            console.log("Connection has been closed");
        };

        wsRef.current = ws;
        return ws;
    }

    useEffect(() => {
        console.log("useEffect called");

    establishWebsocketConnection();

    
    }, []);

    const sendMessage = () => {
        // setChat((prev) => [...prev, { clientId: "Naveen", payload: message }]);
        if (wsRef.current) {
            wsRef.current.send(JSON.stringify({
                type: "message",
                payload: message,
                clientId: "Naveen"
            }))
        }
        setMessage("")
    }

    return (<div>
        <ul>{chat.map((msg, index) => <li key={index}>{msg.clientId}<span>:</span>{msg.payload}</li>)}</ul>
        <div className="flex items-center justify-center gap-2"><input value={message} onChange={(e) => setMessage(e.target.value)} /><button onClick={sendMessage}>Send</button></div></div>
    )
}

export default Notification;
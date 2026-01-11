import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";

export default function Messages(){
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const { breakdownId } = useParams();
    const [userId, setUserId] = useState();
    const messagesRef = useRef(null);
    const API_BASE = "http://127.0.0.1:8000";

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("access");
        if (!token) {
            // not logged in -> redirect
            navigate("/Login");
            return;
        }

        try {
            const decoded = jwtDecode(token);
            setUserId(decoded.user_id);
        } catch (err) {
            console.error("Invalid token", err);
            localStorage.removeItem("access");
            navigate("/Login");
        }
    }, [navigate]);

   useEffect(() => {
        if (!breakdownId) return;

        fetchMessages();
        const interval = setInterval(fetchMessages, 3000);
        return () => clearInterval(interval);
        }, [breakdownId]);


    const fetchMessages = async () => {
        try {
            const res = await fetch(`${API_BASE}/Messages/chat/${breakdownId}/`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
            });

            if (!res.ok) {
                // if unauthorized or other error, clear messages and stop
                console.error("Failed to fetch messages", res.status);
                if (res.status === 401) {
                    // token expired or unauthorized
                    localStorage.removeItem("access");
                    navigate("/Login");
                }
                setMessages([]);
                return;
            }

            const data = await res.json();
            setMessages(data);

            // auto-scroll to bottom
            if (messagesRef.current) {
                messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
            }
        } catch (err) {
            console.error("Error fetching messages", err);
            setMessages([]);
        }
    };

    const sendMessage = async () => {
        const trimmed = (text || "").trim();
        if (!trimmed) return; // don't send empty
        if (!breakdownId) {
            console.error("No breakdown id for chat");
            return;
        }

        try {
            const res = await fetch(`${API_BASE}/Messages/chat/send/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
                body: JSON.stringify({
                    breakdown_id: breakdownId,
                    text: trimmed,
                }),
            });

            if (res.status === 401) {
                console.error("Unauthorized: token may have expired");
                localStorage.removeItem("access");
                navigate("/Login");
                return;
            }

            if (!res.ok) {
                console.error("Failed to send message", res.status);
                return;
            }

            setText("");
            await fetchMessages();
        } catch (err) {
            console.error("Error sending message", err);
        }
    };


    return(
        <div>
            <h1>Messages</h1>
            <div className="chat-box" ref={messagesRef} style={{ maxHeight: "60vh", overflowY: "auto", padding: 8 }}>
            {messages.map((m) => (
                <div
                key={m.id}
                className={String(m.sender) === String(userId) ? "my-msg" : "their-msg"}
                >
                <p>{m.text}</p>
                <small>{m.sender_name}</small>
                </div>
            ))}

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); sendMessage(); } }}
            />
            <button onClick={sendMessage} disabled={!text.trim()}>Send</button>
            </div>
        </div>
    )
}
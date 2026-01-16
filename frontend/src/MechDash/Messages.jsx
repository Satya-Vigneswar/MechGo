import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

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
        if (!token) { navigate("/Login"); return; }
        try { const decoded = jwtDecode(token); setUserId(decoded.user_id); } catch { navigate("/Login"); }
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
                headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
            });
            if (!res.ok) { if (res.status === 401) { navigate("/Login"); } setMessages([]); return; }
            const data = await res.json();
            setMessages(data);
            if (messagesRef.current) { messagesRef.current.scrollTop = messagesRef.current.scrollHeight; }
        } catch (err) { setMessages([]); }
    };

    const sendMessage = async () => {
        const trimmed = (text || "").trim();
        if (!trimmed) return; 
        try {
            const res = await fetch(`${API_BASE}/Messages/chat/send/`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("access")}` },
                body: JSON.stringify({ breakdown_id: breakdownId, text: trimmed }),
            });
            if (res.ok) { setText(""); await fetchMessages(); }
        } catch (err) { console.error(err); }
    };

    return(
        <div className="d-flex flex-column h-100 bg-white shadow-sm rounded-4 overflow-hidden border">
            {/* Header */}
            <div className="p-3 bg-light border-bottom d-flex align-items-center justify-content-between">
                <h5 className="m-0 fw-bold text-primary"><i className="bi bi-chat-dots-fill me-2"></i> Live Chat</h5>
                <button onClick={() => navigate(-1)} className="btn btn-sm btn-outline-secondary rounded-circle" style={{width:"32px", height:"32px"}}><i className="bi bi-x"></i></button>
            </div>

            {/* Messages Area */}
            <div className="flex-grow-1 p-4 overflow-auto bg-light" ref={messagesRef}>
                {messages.length === 0 && <div className="text-center text-muted mt-5"><i className="bi bi-chat-heart fs-1 opacity-25"></i><p>Start the conversation!</p></div>}
                
                {messages.map((m) => {
                    const isMe = String(m.sender) === String(userId);
                    return (
                        <div key={m.id} className={`d-flex mb-3 ${isMe ? "justify-content-end" : "justify-content-start"}`}>
                            <div 
                                className={`p-3 shadow-sm ${isMe ? "bg-primary text-white rounded-bottom-end-0" : "bg-white text-dark border rounded-bottom-start-0"}`}
                                style={{ maxWidth: "75%", borderRadius: "1.2rem" }}
                            >
                                <p className="mb-1">{m.text}</p>
                                <div className={`small opacity-75 ${isMe ? "text-white-50 text-end" : "text-muted"}`} style={{fontSize: "0.7rem"}}>
                                    {m.sender_name}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-top">
                <div className="input-group">
                    <input
                        className="form-control rounded-pill bg-light border-0 px-4"
                        placeholder="Type a message..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); sendMessage(); } }}
                    />
                    <button 
                        className="btn btn-primary rounded-circle ms-2 d-flex align-items-center justify-content-center shadow-sm" 
                        style={{width: "45px", height: "45px"}}
                        onClick={sendMessage} 
                        disabled={!text.trim()}
                    >
                        <i className="bi bi-send-fill"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}
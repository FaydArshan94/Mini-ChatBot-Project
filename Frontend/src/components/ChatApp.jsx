import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { FiPlus, FiMic, FiSend } from "react-icons/fi"; // <-- Add this line
import ReactMarkdown from "react-markdown";

export default function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3000");

    socketRef.current.on("botMessage", (msg) => {
      setMessages((prev) => [...prev, { sender: "Bot", text: msg }]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "You", text: input }]);
    socketRef.current.emit("userMessage", input);
    setInput("");
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col py-10 min-h-screen bg-[#212121] text-white">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-3xl w-full mx-auto">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "You" ? "justify-end" : "justify-start"
            } mb-6`}
          >
            <div
              className={`px-5 py-4 rounded-2xl max-w-[85%] text-base leading-relaxed shadow-md whitespace-pre-line ${
                msg.sender === "You"
                  ? "bg-[#0d6efd] text-white rounded-br-none"
                  : "text-gray-200 rounded-bl-none"
              }`}
              style={{ wordBreak: "break-word", lineHeight: "1.7" }}
            >
              <span className="block mb-2 text-xs font-bold opacity-80">
                {msg.sender}
              </span>

              {/* ✅ Wrap markdown in a div for styling */}
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}

        <div ref={chatEndRef} />
      </div>

      <div className=" fixed bottom-4 left-0 right-0">
        {/* Input */}
        <form
          onSubmit={sendMessage}
          className="flex items-center gap-2 px-4 py-2 bg-[#303030] rounded-full shadow-lg border border-gray-700 w-full max-w-3xl mx-auto"
        >
          {/* Plus icon */}
          <button
            type="button"
            className="text-gray-400 hover:text-white transition"
          >
            <FiPlus size={22} />
          </button>

          {/* Input field */}
          <input
            type="text"
            placeholder="Ask anything"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 text-sm"
          />

          {/* Mic icon */}
          <button
            type="button"
            className="text-gray-400 hover:text-white transition"
          >
            <FiMic size={22} />
          </button>

          {/* Send icon */}
          <button
            type="submit"
            className="text-gray-400 hover:text-white transition"
          >
            <FiSend size={22} />
          </button>
        </form>
      </div>
    </div>
  );
}

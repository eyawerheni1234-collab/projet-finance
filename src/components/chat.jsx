import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const botReply = (msg) => {
    if (msg.includes("budget"))
      return "💡 حاول تقسّم دخلك 50% مصاريف، 30% رغبات، 20% ادخار.";
    if (msg.includes("dépenser"))
      return "📉 راقب مصاريفك اليومية باش ما تتجاوزش الميزانية.";
    if (msg.includes("économiser"))
      return "🏦 الادخار الشهري مهم حتى ولو بمبلغ صغير.";
    return "🤖 أنا مساعدك المالي، اسألني عن budget أو dépenses.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    const botMsg = { from: "bot", text: botReply(input.toLowerCase()) };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="chat-box">
      <h3>💬 Finance Assistant</h3>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={m.from}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Pose une question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Envoyer</button>
      </div>
    </div>
  );
}

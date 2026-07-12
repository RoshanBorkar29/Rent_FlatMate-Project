function ChatBubble({ message }) {
  const isMine = message.sender === "me";

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-3xl px-4 py-3 text-sm shadow-sm ${isMine ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}
      >
        {message.text}
      </div>
    </div>
  );
}

export default ChatBubble;
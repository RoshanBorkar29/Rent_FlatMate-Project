import Button from "../components/Button";
import ChatBubble from "../components/ChatBubble";
import { conversations, messages } from "../data/mockData";

function ChatPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[320px,1fr] lg:px-8">
      <aside className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200 text-left">
        <h1 className="px-2 text-2xl font-bold text-slate-900">Chats</h1>
        <div className="mt-4 space-y-3">
          {conversations.map((item) => (
            <div key={item.name} className={`rounded-2xl px-4 py-3 ${item.active ? "bg-blue-50" : "bg-slate-50"}`}>
              <p className="font-semibold text-slate-900">{item.name}</p>
              <p className="text-sm text-slate-500">{item.preview}</p>
            </div>
          ))}
        </div>
      </aside>

      <section className="flex min-h-[70vh] flex-col rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 text-left">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-xl font-semibold text-slate-900">Aarav</h2>
          <p className="text-sm text-slate-500">Online now</p>
        </div>
        <div className="flex-1 space-y-4 p-5">
          {messages.map((message, index) => (
            <ChatBubble key={index} message={message} />
          ))}
        </div>
        <div className="border-t border-slate-200 p-5">
          <div className="flex gap-3">
            <input className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-400" placeholder="Type a message" />
            <Button>Send</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ChatPage;
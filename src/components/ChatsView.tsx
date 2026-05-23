import { useState } from "react";
import {
  Filter,
  Instagram,
  Globe,
  MessageCircle,
  MoreVertical,
  Paperclip,
  Send,
  Smile,
} from "lucide-react";
import { chats as initialChats } from "../data/mock";
import type { Chat } from "../types";

const channelIcons = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  web: Globe,
};

const channelColors = {
  whatsapp: "text-success",
  instagram: "text-pink-400",
  web: "text-accent",
};

export function ChatsView() {
  const [chats] = useState<Chat[]>(initialChats);
  const [selectedId, setSelectedId] = useState(chats[0]?.id ?? "");
  const [message, setMessage] = useState("");

  const selected = chats.find((c) => c.id === selectedId);
  const ChannelIcon = selected ? channelIcons[selected.channel] : MessageCircle;

  return (
    <div className="flex h-full animate-fade-in">
      <div className="flex w-80 shrink-0 flex-col border-r border-border bg-surface-raised">
        <div className="border-b border-border-subtle px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">Chats</h1>
            <button
              type="button"
              className="rounded-lg p-2 text-text-muted transition-colors hover:bg-surface-overlay hover:text-text"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-0.5 text-xs text-text-subtle">
            {chats.reduce((s, c) => s + c.unread, 0)} mensajes sin leer
          </p>
        </div>

        <ul className="flex-1 overflow-y-auto">
          {chats.map((chat) => {
            const Icon = channelIcons[chat.channel];
            const active = chat.id === selectedId;
            return (
              <li key={chat.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(chat.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                    active ? "bg-accent-glow" : "hover:bg-surface-overlay"
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-overlay text-sm font-semibold">
                      {chat.avatar}
                    </div>
                    {chat.online && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-surface-raised bg-success" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium">{chat.name}</span>
                      <span className="shrink-0 text-[11px] text-text-subtle">{chat.time}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <Icon className={`h-3 w-3 shrink-0 ${channelColors[chat.channel]}`} />
                      <p className="truncate text-xs text-text-muted">{chat.lastMessage}</p>
                    </div>
                  </div>
                  {chat.unread > 0 && (
                    <span className="mt-1 shrink-0 rounded-full bg-accent-muted px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {chat.unread}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-1 flex-col bg-surface">
        {selected ? (
          <>
            <header className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-overlay text-sm font-semibold">
                  {selected.avatar}
                </div>
                <div>
                  <p className="font-semibold">{selected.name}</p>
                  <p className="flex items-center gap-1.5 text-xs text-text-subtle">
                    <ChannelIcon className={`h-3 w-3 ${channelColors[selected.channel]}`} />
                    {selected.online ? (
                      <span className="text-success">En línea</span>
                    ) : (
                      "Desconectado"
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-lg p-2 text-text-muted hover:bg-surface-overlay"
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {selected.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "agent" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                      msg.sender === "agent"
                        ? "rounded-br-md bg-accent-muted text-white"
                        : "rounded-bl-md border border-border bg-surface-raised"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        msg.sender === "agent" ? "text-white/60" : "text-text-subtle"
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <footer className="border-t border-border px-6 py-4">
              <div className="flex items-end gap-2 rounded-xl border border-border bg-surface-raised px-3 py-2">
                <button type="button" className="p-2 text-text-subtle hover:text-text-muted">
                  <Paperclip className="h-5 w-5" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-text-subtle"
                />
                <button type="button" className="p-2 text-text-subtle hover:text-text-muted">
                  <Smile className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-accent-muted p-2.5 text-white transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-text-muted">
            Selecciona una conversación
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string;
  sender_role: "user" | "admin";
  message: string;
  created_at: string;
};

export default function UserChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    async function initChat() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);

      // Fetch initial messages
      const { data } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
        
      if (data) setMessages(data);
      setLoading(false);

      // Subscribe to real-time updates (append Date.now to avoid React Strict Mode race conditions)
      const channel = supabase.channel(`chat_${user.id}_${Date.now()}`);
      
      channel.on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages", filter: `user_id=eq.${user.id}` },
        (payload) => {
          setMessages((prev) => {
            const newMsg = payload.new as Message;
            if (prev.some((m) => m.id === newMsg.id)) {
              return prev;
            }
            return [...prev, newMsg];
          });
        }
      ).subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }

    initChat();
  }, []);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !userId) return;
    
    const text = newMessage;
    setNewMessage(""); // Optimistic clear

    await supabase.from("chat_messages").insert([{
      user_id: userId,
      sender_role: "user",
      message: text
    }]);
  };

  if (loading) return <div>Loading chat...</div>;

  return (
    <div className="max-w-3xl mx-auto h-[600px] bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      <div className="bg-brand-700 text-white p-4">
        <h2 className="font-bold text-lg">Support Chat</h2>
        <p className="text-brand-100 text-xs">An advisor will respond shortly.</p>
      </div>

      <div ref={scrollContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            Send a message to start chatting with our support team.
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender_role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                msg.sender_role === "user" 
                  ? "bg-brand-600 text-white rounded-br-sm" 
                  : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
              }`}>
                {msg.message}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-full bg-slate-100 border-transparent focus:border-brand-500 focus:bg-white focus:ring-0 px-4 text-sm outline-none transition-all"
        />
        <button 
          type="submit"
          disabled={!newMessage.trim()}
          className="bg-brand-700 text-white rounded-full p-2.5 hover:bg-brand-800 transition-colors disabled:opacity-50"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
}

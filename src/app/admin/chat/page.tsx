"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string;
  user_id: string;
  sender_role: "user" | "admin";
  message: string;
  created_at: string;
};

type ActiveUser = {
  user_id: string;
  name: string;
  last_message: string;
  updated_at: string;
};

export default function AdminChatPage() {
  const [activeUsers, setActiveUsers] = useState<ActiveUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchActiveUsers();
    
    // Subscribe to new messages across all users to update the active list
    const channel = supabase.channel(`admin_chat_overview_${Date.now()}`);
    
    channel.on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "chat_messages" },
      (payload) => {
        const msg = payload.new as Message;
        // Refresh active users to get latest
        fetchActiveUsers();
        // If this message is for the currently selected user, add it to the view
        if (selectedUser === msg.user_id) {
          setMessages((prev) => {
            if (prev.some((m) => m.id === msg.id)) return prev;
            return [...prev, msg];
          });
        }
      }
    ).subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedUser]);

  async function fetchActiveUsers() {
    // Fetch unique users from chat_messages
    const { data: msgs, error } = await supabase
      .from("chat_messages")
      .select("user_id, message, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching chat messages:", error);
      return;
    }

    if (msgs) {
      // Group by user_id to get the latest message per user
      const usersMap = new Map<string, ActiveUser>();
      const userIds = new Set<string>();

      msgs.forEach((m: any) => {
        if (!usersMap.has(m.user_id)) {
          usersMap.set(m.user_id, {
            user_id: m.user_id,
            name: "Unknown User", // Will update below
            last_message: m.message,
            updated_at: m.created_at,
          });
          userIds.add(m.user_id);
        }
      });

      // Fetch profiles for the unique user IDs
      if (userIds.size > 0) {
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, name")
          .in("id", Array.from(userIds));
          
        if (profiles) {
          profiles.forEach((profile: any) => {
            const user = usersMap.get(profile.id);
            if (user) {
              user.name = profile.name || "Unknown User";
            }
          });
        }
      }

      setActiveUsers(Array.from(usersMap.values()));
    }
  }

  useEffect(() => {
    if (selectedUser) {
      fetchMessages(selectedUser);
    } else {
      setMessages([]);
    }
  }, [selectedUser]);

  async function fetchMessages(userId: string) {
    const { data } = await supabase
      .from("chat_messages")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });
    if (data) setMessages(data);
  }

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
    if (!newMessage.trim() || !selectedUser) return;
    
    const text = newMessage;
    setNewMessage("");

    await supabase.from("chat_messages").insert([{
      user_id: selectedUser,
      sender_role: "admin",
      message: text
    }]);
  };

  return (
    <div className="flex h-[80vh] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      
      {/* Sidebar: User List */}
      <div className="w-1/3 border-r border-slate-200 flex flex-col bg-slate-50">
        <div className="p-4 border-b border-slate-200 bg-white">
          <h2 className="font-bold text-slate-800">Active Chats</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {activeUsers.map((user) => (
            <button
              key={user.user_id}
              onClick={() => setSelectedUser(user.user_id)}
              className={`w-full text-left p-4 border-b border-slate-100 hover:bg-white transition-colors ${
                selectedUser === user.user_id ? "bg-white border-l-4 border-l-brand-600" : ""
              }`}
            >
              <div className="font-bold text-slate-900 text-sm truncate">{user.name}</div>
              <div className="text-xs text-slate-500 truncate mt-1">{user.last_message}</div>
            </button>
          ))}
          {activeUsers.length === 0 && (
            <div className="p-4 text-center text-sm text-slate-400 mt-10">No active chats</div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedUser ? (
          <>
            <div className="p-4 border-b border-slate-200 shadow-sm z-10 flex items-center justify-between">
              <h2 className="font-bold text-slate-800">
                {activeUsers.find(u => u.user_id === selectedUser)?.name || "User"}
              </h2>
            </div>
            
            <div ref={scrollContainerRef} className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender_role === "admin" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                    msg.sender_role === "admin" 
                      ? "bg-slate-800 text-white rounded-br-sm" 
                      : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm"
                  }`}>
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type reply..."
                className="flex-1 rounded-lg border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 px-4 py-2.5 text-sm outline-none transition-all"
              />
              <button 
                type="submit"
                disabled={!newMessage.trim()}
                className="bg-brand-700 text-white rounded-lg px-6 py-2.5 font-bold hover:bg-brand-800 transition-colors disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 flex-col gap-3">
            <svg className="w-12 h-12 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Select a conversation to start chatting
          </div>
        )}
      </div>

    </div>
  );
}

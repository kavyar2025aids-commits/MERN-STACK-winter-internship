import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Sun, Moon, Send, Loader2, Plus, MessageSquare, Menu } from 'lucide-react';
import { useTheme } from './context/ThemeContext.jsx';

function App() {
  const { theme, toggleTheme } = useTheme();
  
  const [chats, setChats] = useState([
    { 
      id: 1,
     title: 'New Chat', 
     messages: [{ role: 'ai', text: 'Hello! How can I help you today?'

      }] }
  ]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // State for mobile sidebar toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 
  
  const messagesEndRef = useRef(null);

  const activeChat = chats.find(chat => chat.id === activeChatId);
  const messages = activeChat ? activeChat.messages : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleNewChat = () => {
    const newId = Date.now();
    const newChat = {
      id: newId,
      title: 'New Chat',
      messages: [{ role: 'ai', text: 'How can I help you today?' }]
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newId);
    if (window.innerWidth < 768) setIsSidebarOpen(false); // Close sidebar on mobile
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    setChats(prevChats => prevChats.map(chat => {
      if (chat.id === activeChatId) {
        return { ...chat, messages: [...chat.messages, { role: 'user', text: userMessage }] };
      }
      return chat;
    }));

    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/ai/chat', {
        message: userMessage,
      });
      
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          const newTitle = chat.messages.length === 1 ? (userMessage.slice(0, 20) + '...') : chat.title;
          return { 
            ...chat, 
            title: newTitle,
            messages: [...chat.messages, { role: 'ai', text: response.data.reply }] 
          };
        }
        return chat;
      }));

    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Something went wrong.';
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, { role: 'ai', text: `Error: ${errorMsg}` }] };
        }
        return chat;
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-4">
          <button onClick={handleNewChat} className="w-full flex items-center justify-center gap-2 p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors font-medium">
            <Plus size={18} /> New Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-2">
          {chats.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => { setActiveChatId(chat.id); if(window.innerWidth < 768) setIsSidebarOpen(false); }}
              className={`flex items-center gap-2 p-3 mb-1 rounded-lg cursor-pointer text-sm truncate transition-colors ${chat.id === activeChatId ? 'bg-gray-200 dark:bg-gray-700 font-medium' : 'hover:bg-gray-200 dark:hover:bg-gray-700 opacity-80'}`}
            >
              <MessageSquare size={16} className="shrink-0" />
              <span className="truncate">{chat.title}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* OVERLAY for mobile sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* MAIN CHAT AREA */}
      <div className="flex-1 flex flex-col h-full w-full">
        <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold">Gemini Chatbot</h1>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl rounded-bl-none flex items-center gap-3">
                <Loader2 className="animate-spin text-blue-500" size={20} />
                <span className="text-sm font-medium">Gemini is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1 p-4 bg-gray-100 dark:bg-gray-800 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}

export default App;
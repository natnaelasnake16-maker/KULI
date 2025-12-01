
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MOCK_CONVERSATIONS, MOCK_USERS } from '../constants';
import { Search, Send, Sparkles, MoreVertical, Phone, MessageCircle } from 'lucide-react';
import { polishMessage } from '../services/geminiService';
import { Conversation } from '../types';

export const Messages: React.FC = () => {
  const location = useLocation();
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);

  useEffect(() => {
    // Check if we navigated here with a specific partner in mind
    const state = location.state as { partnerId?: string } | null;
    const partnerId = state?.partnerId;

    if (partnerId) {
      const existingConv = conversations.find(c => c.partnerId === partnerId);
      
      if (existingConv) {
        setActiveConvId(existingConv.id);
      } else {
        // Create a new temporary conversation if one doesn't exist
        const partner = MOCK_USERS[partnerId];
        if (partner) {
          const newConv: Conversation = {
            id: `new_${Date.now()}`,
            partnerId: partnerId,
            partner: partner,
            lastMessage: 'Start a conversation...',
            unreadCount: 0,
            updatedAt: new Date().toISOString(),
            messages: []
          };
          setConversations(prev => [newConv, ...prev]);
          setActiveConvId(newConv.id);
        }
      }
    } else {
       // Default to first conversation if none selected
       if (conversations.length > 0 && !activeConvId) {
         setActiveConvId(conversations[0].id);
       }
    }
  }, [location.state]);

  const activeConv = conversations.find(c => c.id === activeConvId);

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeConvId) return;

    const newMessage = {
      id: Date.now().toString(),
      senderId: 'current_user',
      text: inputText,
      timestamp: new Date().toISOString()
    };

    setConversations(prevConvs => 
      prevConvs.map(conv => {
        if (conv.id === activeConvId) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: inputText,
            updatedAt: new Date().toISOString(),
            unreadCount: 0
          };
        }
        return conv;
      })
    );

    setInputText('');
  };

  const handlePolish = async () => {
    if (!inputText.trim()) return;
    setIsPolishing(true);
    const polished = await polishMessage(inputText);
    setInputText(polished);
    setIsPolishing(false);
  };

  const sortedConversations = [...conversations].sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)]">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-full flex">
        
        {/* Sidebar */}
        <div className={`w-full md:w-1/3 border-r border-gray-200 flex flex-col bg-gray-50/50 ${activeConvId ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-gray-200 bg-white">
            <h2 className="text-xl font-bold text-kuli-navy mb-4">Messages</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-kuli-navy/20 text-sm"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>
          
          <div className="overflow-y-auto flex-1">
            {sortedConversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${activeConvId === conv.id ? 'bg-blue-50/50 border-l-4 border-l-kuli-navy' : 'border-l-4 border-l-transparent'}`}
              >
                <img src={conv.partner.avatarUrl} alt={conv.partner.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className={`font-semibold ${activeConvId === conv.id ? 'text-kuli-navy' : 'text-gray-900'}`}>{conv.partner.name}</span>
                    <span className="text-xs text-gray-400">
                      {new Date(conv.updatedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-kuli-coral text-white text-[10px] font-bold rounded-full flex items-center justify-center mt-2">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex-col bg-white ${!activeConvId ? 'hidden md:flex' : 'flex'}`}>
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white shadow-sm z-10">
                <div className="flex items-center gap-3">
                  <button onClick={() => setActiveConvId(null)} className="md:hidden text-gray-500 mr-2">
                    ← Back
                  </button>
                  <img src={activeConv.partner.avatarUrl} alt={activeConv.partner.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <h3 className="font-bold text-gray-900">{activeConv.partner.name}</h3>
                    <div className="flex items-center gap-1">
                       <span className={`w-2 h-2 rounded-full ${activeConv.partner.verified ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                       <span className="text-xs text-gray-500">{activeConv.partner.verified ? 'Verified' : 'Offline'}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                   <button className="p-2 text-gray-400 hover:text-kuli-navy hover:bg-gray-100 rounded-full transition-colors">
                      <Phone className="w-5 h-5" />
                   </button>
                   <button className="p-2 text-gray-400 hover:text-kuli-navy hover:bg-gray-100 rounded-full transition-colors">
                      <MoreVertical className="w-5 h-5" />
                   </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
                {activeConv.messages.length === 0 ? (
                  <div className="text-center text-gray-400 mt-10">
                    <p>Start chatting with {activeConv.partner.name}!</p>
                  </div>
                ) : (
                  activeConv.messages.map(msg => {
                    const isMe = msg.senderId === 'current_user';
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                         {!isMe && (
                           <img src={activeConv.partner.avatarUrl} className="w-8 h-8 rounded-full mr-2 mt-auto" alt="sender"/>
                         )}
                         <div className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                           isMe 
                             ? 'bg-kuli-navy text-white rounded-br-none' 
                             : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                         }`}>
                           {msg.text}
                         </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-200 bg-white">
                 <div className="bg-gray-100 rounded-2xl p-2 flex items-end gap-2">
                    <textarea
                      placeholder="Type a message..."
                      className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 min-h-[44px] py-3 px-3 text-sm text-gray-900 placeholder-gray-500"
                      value={inputText}
                      onChange={e => setInputText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <div className="flex flex-col gap-1 pb-1">
                       <button 
                         onClick={handlePolish}
                         disabled={isPolishing || !inputText}
                         className="p-2 text-purple-600 hover:bg-purple-50 rounded-full transition-colors group relative"
                         title="Enhance with AI"
                       >
                         <Sparkles className={`w-5 h-5 ${isPolishing ? 'animate-pulse' : ''}`} />
                       </button>
                       <button 
                         onClick={handleSendMessage}
                         disabled={!inputText}
                         className="p-2 bg-kuli-navy text-white rounded-xl hover:bg-opacity-90 transition-colors disabled:opacity-50"
                       >
                         <Send className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/30">
               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                 <MessageCircle className="w-8 h-8 text-gray-300" />
               </div>
               <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

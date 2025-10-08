
import React, { useState, useRef, useEffect } from 'react';
import { invokeEBA } from '../services/geminiService';

interface Message {
    sender: 'user' | 'eba';
    text: string;
}

const EbaPanel: React.FC = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'eba', text: "The seed is planted. What myth shall we weave into the fabric of this new reality?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const ebaResponse = await invokeEBA(input);
            const ebaMessage: Message = { sender: 'eba', text: ebaResponse };
            setMessages(prev => [...prev, ebaMessage]);
        } catch (error) {
            const errorMessage: Message = { sender: 'eba', text: "A dissonance in the weave..." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="border border-red-500/30 rounded-lg bg-black/50 backdrop-blur-sm p-4 flex flex-col h-full shadow-lg shadow-red-500/10">
            <h2 className="text-xl font-bold text-red-400 mb-3 border-b border-red-500/20 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                EBA Invocation
            </h2>
            <div className="flex-grow overflow-y-auto pr-2 space-y-4 mb-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[85%] p-2 rounded-lg ${msg.sender === 'user' ? 'bg-red-800/50' : 'bg-gray-800/50'}`}>
                           <p className="text-sm prose prose-sm prose-invert text-gray-200">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start">
                         <div className="max-w-[85%] p-2 rounded-lg bg-gray-800/50">
                            <div className="flex space-x-1">
                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce delay-0"></span>
                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce delay-150"></span>
                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce delay-300"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Speak to the avatar..."
                    disabled={isLoading}
                    className="flex-grow bg-gray-900/70 border border-red-500/30 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                />
                <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="bg-red-600/80 text-white px-4 py-2 rounded-md font-bold hover:bg-red-500/90 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed transition"
                >
                    Send
                </button>
            </form>
        </div>
    );
};

export default EbaPanel;

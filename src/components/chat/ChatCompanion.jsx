import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Mic, Volume2 } from 'lucide-react';
import { useAudio } from '../../contexts/AudioContext';
import { analyzeInput } from '../../utils/chatbotLogic';
import './ChatCompanion.css';

const ChatCompanion = () => {
    const { updateVolume } = useAudio();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your Mindset Coach. How are you feeling today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // Text-to-Speech Function
    const speak = (text) => {
        if ('speechSynthesis' in window) {
            // Cancel potential previous speech
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            // Select a nice voice if available (optional)
            const voices = window.speechSynthesis.getVoices();
            // Try to find a calming voice, otherwise default
            // Note: Voice availability depends heavily on OS/Browser

            utterance.rate = 0.9; // Slightly slower for calming effect
            utterance.pitch = 1.0;

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);

            window.speechSynthesis.speak(utterance);
        }
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Add User Message
        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Analyze and Respond
        setTimeout(() => {
            const result = analyzeInput(userMsg.text);
            const botMsg = { id: Date.now() + 1, text: result.text, sender: 'bot' };
            setMessages(prev => [...prev, botMsg]);

            // Speak response
            speak(result.text);

            // Update Mix if applicable
            if (result.mix) {
                Object.entries(result.mix).forEach(([key, val]) => {
                    updateVolume(key, val);
                });
            }
        }, 600);
    };

    return (
        <div className={`chat-companion-container ${isOpen ? 'open' : ''}`}>
            {/* Toggle Button */}
            {!isOpen && (
                <button className="chat-fab" onClick={() => setIsOpen(true)}>
                    <img src="/robot-avatar.png" alt="AI" className="fab-avatar" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }} />
                    <MessageSquare size={24} className="fab-icon-fallback" style={{ display: 'none' }} />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <div className="chat-title">
                            <span className="bot-avatar-sm">AI</span>
                            <h3>Mindset Coach</h3>
                        </div>
                        <button className="close-chat" onClick={() => setIsOpen(false)}>
                            <X size={18} />
                        </button>
                    </div>

                    <div className="chat-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`message ${msg.sender}`}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className="chat-input-area" onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="I'm feeling..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" disabled={!input.trim()}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default ChatCompanion;

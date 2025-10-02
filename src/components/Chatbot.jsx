import React, { useState } from 'react';

const initialMessages = [
  { from: 'ai', text: 'नमस्ते किसान भाई! मैं आपकी कैसे मदद कर सकता हूँ?' }
];

const Chatbot = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const sendMessage = e => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { from: 'user', text: input }]);
    // Demo: AI replies with a static message
    setTimeout(() => {
      setMessages(msgs => [...msgs, { from: 'ai', text: 'यह डेमो उत्तर है। जल्द ही AI से जुड़ जाएगा!' }]);
    }, 800);
    setInput('');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow flex flex-col h-96">
      <h2 className="text-2xl font-bold mb-2 text-green-700">AI Agent</h2>
      <div className="flex-1 overflow-y-auto mb-2 border p-2 rounded bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <span className={`px-3 py-1 rounded-lg ${msg.from === 'user' ? 'bg-green-200' : 'bg-green-100'}`}>{msg.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Type your message..." />
        <button type="submit" className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">Send</button>
      </form>
    </div>
  );
};

export default Chatbot;


import React, { useState } from 'react';

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, fromUser: true }]);
      setInput('');
    }
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-lg font-bold mb-4">Chat avec le marchand</h2>
      <div className="h-48 overflow-y-auto border p-2 mb-2 bg-gray-50 rounded">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 text-sm ${msg.fromUser ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block px-2 py-1 rounded ${msg.fromUser ? 'bg-blue-200' : 'bg-gray-300'}`}>{msg.text}</span>
          </div>
        ))}
      </div>
      <div className="flex">
        <input className="flex-grow p-2 border rounded-l" value={input} onChange={e => setInput(e.target.value)} placeholder="Votre message..." />
        <button className="bg-blue-600 text-white px-4 rounded-r" onClick={handleSend}>Envoyer</button>
      </div>
    </div>
  );
};

export default ChatBox;

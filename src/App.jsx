import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import Weather from './components/Weather';
import Chatbot from './components/Chatbot';
import FloatingChatButton from './components/FloatingChatButton';

function App() {
  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/chat" element={<Chatbot />} />
        </Routes>
      </div>
      <FloatingChatButton />
    </div>
  );
}

export default App;

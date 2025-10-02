import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-green-700 text-white p-4 shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">KisanConnect</Link>
      <div className="space-x-4">
        <Link to="/weather" className="hover:underline">Weather</Link>
        {/* AI Agent link removed from navbar — use floating chat button instead */}
        <Link to="/register" className="hover:underline">Register</Link>
        <Link to="/login" className="hover:underline">Login</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;

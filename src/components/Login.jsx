import React, { useState } from 'react';

const Login = () => {
  const [form, setForm] = useState({ phone: '', password: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert('Login successful! (Demo only)');
  };
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-green-700">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="w-full p-2 border rounded" required />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="w-full p-2 border rounded" required />
        <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">Login</button>
      </form>
    </div>
  );
};

export default Login;

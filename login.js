import axios from 'axios';
import { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/login', { email, password });
      localStorage.setItem('token', res.data.token);
      // Redirect to dashboard
    } catch (err) { /* Handle error */ }
  };

  return (
    <div>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <a href="http://localhost:5000/auth/twitter">Connect Twitter</a>
      <a href="http://localhost:5000/auth/instagram">Connect Instagram</a>
    </div>
  );
};
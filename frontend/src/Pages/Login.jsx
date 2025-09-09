import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [input, setInput] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', input);
      localStorage.setItem('token', res.data.token);
      alert('Login Successful');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login Failed');
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Please enter your credentials</p>

        <input
          type="email"
          placeholder="Email"
          value={input.email}
          onChange={e => setInput({ ...input, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={input.password}
          onChange={e => setInput({ ...input, password: e.target.value })}
          required
        />
        <button type="submit">Login</button>

        <div className="login-footer">
          <p>Don't have an account? <span onClick={() => navigate('/signup')}>Sign up</span></p>
        </div>
      </form>
    </div>
  );
};

export default Login;

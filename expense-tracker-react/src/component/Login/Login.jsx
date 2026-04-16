import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8686/api/auth/login', { username, password });
            localStorage.setItem('userId', res.data.id);
            localStorage.setItem('username', res.data.username);
            navigate('/dashboard');
        } catch (err) {
            alert("Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="login-card">
            <h2>Expense Tracker Login</h2>
            <form onSubmit={handleLogin}>
                <input className="login-input" type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <input className="login-input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button className="login-btn" type="submit">Login</button>
            </form>
            <p>Don't have an account? <Link to="/register">Register</Link></p>
        </div>
    );
};

export default Login;
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8686/api/auth/register', { username, password });
            alert("Registration Successful! You can now login.");
            navigate('/');
        } catch (err) {
            alert("Registration failed. Username might already be taken.");
        }
    };

    return (
        <div className="register-card">
            <h2>Register Account</h2>
            <form onSubmit={handleRegister}>
                <input 
                    className="register-input" 
                    type="text" 
                    placeholder="Choose a Username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required 
                />
                <input 
                    className="register-input" 
                    type="password" 
                    placeholder="Choose a Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <button className="register-btn" type="submit">Register</button>
            </form>
            <p>Already have an account? <Link to="/">Login here</Link></p>
        </div>
    );
};

export default Register;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="dashboard-card">
            <h2>Welcome to Expense Tracker, {username}!</h2>
            <div className="btn-container">
                <button className="dash-btn btn-add" onClick={() => navigate('/add')}>Add Expenses</button>
                <button className="dash-btn btn-update" onClick={() => navigate('/update')}>Update Expenses</button>
                <button className="dash-btn" style={{ backgroundColor: 'rgb(52, 152, 219)' }} onClick={() => navigate('/list')}>View List</button>
            </div>
            <button className="dash-btn btn-logout" onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UpdateExpense.css';

const UpdateExpense = () => {
    const [expenses, setExpenses] = useState([]);
    const [editingExpense, setEditingExpense] = useState(null); 
    
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    const fetchExpenses = async () => {
        try {
            const res = await axios.get(`http://localhost:8686/api/expenses/user/${userId}`);
            setExpenses(res.data);
        } catch (err) {
            console.error("Failed to fetch", err);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8686/api/expenses/${editingExpense.id}`, editingExpense);
            alert("Expense Updated Successfully!");
            setEditingExpense(null); 
            fetchExpenses(); 
        } catch (err) {
            alert("Failed to update expense");
            console.error(err);
        }
    };

    return (
        <div className="expense-wrapper">
            <button className="back-btn" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>

            {editingExpense && (
                <div className="table-container" style={{ border: '2px solid rgb(243, 156, 18)', marginBottom: '30px' }}>
                    <h2 style={{ color: 'rgb(243, 156, 18)' }}>Update Expense</h2>
                    <form onSubmit={handleUpdate}>
                        <input 
                            className="auth-input" 
                            type="text" 
                            value={editingExpense.description} 
                            onChange={(e) => setEditingExpense({...editingExpense, description: e.target.value})} 
                            required 
                            style={{ display: 'block', marginBottom: '10px', width: '100%' }}
                        />
                        <input 
                            className="auth-input" 
                            type="number" 
                            value={editingExpense.amount} 
                            onChange={(e) => setEditingExpense({...editingExpense, amount: e.target.value})} 
                            required 
                            style={{ display: 'block', marginBottom: '10px', width: '100%' }}
                        />
                        <input 
                            className="auth-input" 
                            type="date" 
                            value={editingExpense.date} 
                            onChange={(e) => setEditingExpense({...editingExpense, date: e.target.value})} 
                            required 
                            style={{ display: 'block', marginBottom: '10px', width: '100%' }}
                        />
                        <button className="edit-action-btn" type="submit" style={{ marginRight: '10px' }}>Confirm Update</button>
                        <button className="back-btn" type="button" onClick={() => setEditingExpense(null)}>Cancel</button>
                    </form>
                </div>
            )}

            <div className="table-container">
                <h2>Your Expenses</h2>
                <table className="expense-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map(exp => (
                            <tr key={exp.id}>
                                <td>{exp.date}</td>
                                <td>{exp.description}</td>
                                <td>₹{exp.amount}</td>
                                <td>
                                    <button 
                                        className="edit-action-btn" 
                                        onClick={() => setEditingExpense(exp)}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UpdateExpense;
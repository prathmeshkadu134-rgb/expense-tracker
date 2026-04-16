import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddExpense.css';

const AddExpense = () => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');
    
    const navigate = useNavigate();
    
    const userId = localStorage.getItem('userId');

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8686/api/expenses/user/${userId}`, {
                description, 
                amount: parseFloat(amount), 
                date
            });
            alert("Expense Added Successfully!");
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert("Failed to add expense. Please try again.");
        }
    };

    return (
        <div className="expense-card">
            <h2>Add New Expense</h2>
            <form onSubmit={handleAdd}>
                <input 
                    className="expense-input" 
                    type="text" 
                    placeholder="Description (e.g., Groceries, Rent)" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    required 
                />
                <input 
                    className="expense-input" 
                    type="number" 
                    placeholder="Amount (₹)" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    required 
                    step="0.01"
                />
                <input 
                    className="expense-input" 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    required 
                />
                <button className="expense-btn" type="submit">Save Expense</button>
                <button 
                    className="expense-btn btn-back" 
                    type="button" 
                    onClick={() => navigate('/dashboard')}
                >
                    Back to Dashboard
                </button>
            </form>
        </div>
    );
};

export default AddExpense;
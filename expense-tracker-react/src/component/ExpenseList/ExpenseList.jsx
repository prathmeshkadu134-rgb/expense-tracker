import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ExpenseList.css'; 

const ExpenseList = () => {
    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                const res = await axios.get(`http://localhost:8686/api/expenses/user/${userId}`);
                setExpenses(res.data);
            } catch (err) {
                console.error("Failed to fetch expenses", err);
            }
        };
        fetchExpenses();
    }, [userId]);

    const totalSpent = expenses.reduce((sum, current) => sum + current.amount, 0);

    return (
        <div className="list-wrapper" >
            <button className="back-btn" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>

            <div className="table-container">
                <h2>All Expenses</h2>
                {expenses.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '20px', color: 'gray' }}>No expenses found. Time to add some!</p>
                ) : (
                    <>
                        <table className="expense-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses.map(exp => (
                                    <tr key={exp.id}>
                                        <td>{exp.date}</td>
                                        <td>{exp.description}</td>
                                        <td style={{ color: 'rgb(231, 76, 60)', fontWeight: 'bold' }}>
                                            - ₹{exp.amount.toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        
                        
                    </>
                )}
            </div>
        </div>
    );
};

export default ExpenseList;
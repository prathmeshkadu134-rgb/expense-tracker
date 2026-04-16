import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './component/Login/Login';
import Register from './component/Register/Register';
import Dashboard from './component/Dashboard/Dashboard';
import AddExpense from './component/AddExpense/AddExpense';
import UpdateExpense from './component/UpdateExpense/UpdateExpense';
import './App.css';
import ExpenseList from './component/ExpenseList/ExpenseList';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add" element={<AddExpense />} />
          <Route path="/list" element={<ExpenseList />} />
          <Route path="/update" element={<UpdateExpense />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
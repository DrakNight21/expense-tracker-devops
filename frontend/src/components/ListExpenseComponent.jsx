import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ExpenseService from '../services/ExpenseService';
import ExpensePieChart from './ExpensePieChart';
// Delete expense feature updated

const ListExpenseComponent = () => {
    const [expenses, setExpenses] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    
    // --- CHANGE 1: ADD SEARCH STATE ---
    const [searchTerm, setSearchTerm] = useState('');

    const [budget, setBudget] = useState(() => {
        const savedBudget = localStorage.getItem('monthlyBudget');
        return savedBudget ? parseFloat(savedBudget) : 2000;
    });
    const [isEditingBudget, setIsEditingBudget] = useState(false);
    const [tempBudget, setTempBudget] = useState(budget);

    useEffect(() => {
        getAllExpenses();
    }, []);

    const getAllExpenses = () => {
        ExpenseService.getAllExpenses().then((response) => {
            setExpenses(response.data);
            calculateTotal(response.data);
        }).catch(error => {
            console.log(error);
        });
    };

    const calculateTotal = (data) => {
        const total = data.reduce((sum, current) => sum + current.amount, 0);
        setTotalAmount(total);
    };

    const deleteExpense = (expenseId) => {
        ExpenseService.deleteExpense(expenseId).then((response) => {
            getAllExpenses();
        }).catch(error => {
            console.log(error);
        })
    };

    const handleBudgetSave = () => {
        setBudget(tempBudget);
        localStorage.setItem('monthlyBudget', tempBudget);
        setIsEditingBudget(false);
    };

    // --- CHANGE 2: THE FILTER LOGIC ---
    // We filter the expenses based on Description OR Category
    const filteredExpenses = expenses.filter(expense => 
        expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const percentage = Math.min((totalAmount / budget) * 100, 100);
    let progressColor = "bg-success"; 
    let alertMessage = null;
    if (percentage >= 90) {
        progressColor = "bg-danger"; 
        alertMessage = "⚠️ Warning: You are about to exceed your budget!";
    } else if (percentage >= 50) {
        progressColor = "bg-warning text-dark"; 
    }

    return (
        <div className="container mt-4">
            {/* Dashboard Section (Unchanged) */}
            <div className="row mb-4">
                <div className="col-md-5 mb-3">
                    <div className="card shadow h-100">
                        <div className="card-header fw-bold bg-dark text-white d-flex justify-content-between align-items-center">
                            <span>Monthly Summary</span>
                            <button className="btn btn-sm btn-outline-light" onClick={() => setIsEditingBudget(!isEditingBudget)}>
                                {isEditingBudget ? "Close" : "Edit Budget"}
                            </button>
                        </div>
                        <div className="card-body">
                            {isEditingBudget && (
                                <div className="input-group mb-3">
                                    <span className="input-group-text">Set Budget ₹</span>
                                    <input type="number" className="form-control" value={tempBudget} onChange={(e) => setTempBudget(Number(e.target.value))}/>
                                    <button className="btn btn-primary" onClick={handleBudgetSave}>Save</button>
                                </div>
                            )}
                            <h2 className="display-4 fw-bold text-center mb-0">₹{totalAmount.toFixed(2)}</h2>
                            <p className="text-center text-muted mb-3">spent of ₹{budget} budget</p>
                            <div className="progress" style={{ height: '25px' }}>
                                <div className={`progress-bar ${progressColor} progress-bar-striped progress-bar-animated`} role="progressbar" style={{ width: `${percentage}%` }}>{percentage.toFixed(0)}%</div>
                            </div>
                            {alertMessage && <div className="alert alert-danger mt-3 py-2 text-center" role="alert">{alertMessage}</div>}
                            <hr />
                            <div className="d-grid">
                                <Link to="/add-expense" className="btn btn-success fw-bold shadow-sm">+ Add New Expense</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-7 mb-3">
                    <ExpensePieChart expenses={expenses} />
                </div>
            </div>

            {/* Table Section */}
            <div className="card shadow-sm">
                <div className="card-body">
                    
                    {/* --- CHANGE 3: SEARCH BAR INPUT --- */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="card-title text-secondary mb-0">Transaction History</h4>
                        <div style={{ width: '300px' }}>
                            <input 
                                type="text" 
                                className="form-control" 
                                placeholder="🔍 Search expenses..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover text-center align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* WE USE 'filteredExpenses' HERE INSTEAD OF 'expenses' */}
                                {filteredExpenses.map(expense =>
                                    <tr key={expense.id}>
                                        <td className="fw-bold text-start ps-5">{expense.description}</td>
                                        <td><span className="badge rounded-pill bg-info text-dark">{expense.category}</span></td>
                                        <td className="text-danger fw-bold">-₹{expense.amount}</td>
                                        <td>
                                            <Link className="btn btn-outline-primary btn-sm me-2" to={`/edit-expense/${expense.id}`}>Edit</Link>
                                            <button className="btn btn-outline-danger btn-sm" onClick={() => deleteExpense(expense.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )}
                                {filteredExpenses.length === 0 && 
                                    <tr><td colSpan="4" className="text-center text-muted py-5">
                                        {searchTerm ? "No matching results found." : "No expenses found."}
                                    </td></tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ListExpenseComponent;
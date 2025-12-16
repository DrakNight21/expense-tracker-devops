import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import ExpenseService from '../services/ExpenseService';
// Add expense feature updated


const AddExpenseComponent = () => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const navigate = useNavigate();
    const { id } = useParams(); // Get ID from URL

    const saveOrUpdateExpense = (e) => {
        e.preventDefault();
        const expense = { description, amount, category };

        if (id) {
            ExpenseService.updateExpense(id, expense).then((response) => {
                navigate('/expenses');
            }).catch(error => {
                console.log(error);
            });
        } else {
            ExpenseService.createExpense(expense).then((response) => {
                navigate('/expenses');
            }).catch(error => {
                console.log(error);
            });
        }
    };

    useEffect(() => {
        if (id) {
            ExpenseService.getExpenseById(id).then((response) => {
                setDescription(response.data.description);
                setAmount(response.data.amount);
                setCategory(response.data.category);
            }).catch(error => {
                console.log(error);
            });
        }
    }, [id]);

    const title = () => {
        if (id) {
            return <h3 className="text-center mt-3">Update Expense</h3>
        } else {
            return <h3 className="text-center mt-3">Add Expense</h3>
        }
    }

    return (
        <div className="container mt-5">
            <div className="card col-md-6 offset-md-3 shadow">
                {title()}
                <div className="card-body">
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <input type="text" className="form-control"
                                value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Amount</label>
                            <input type="number" className="form-control"
                                value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <input type="text" className="form-control"
                                value={category} onChange={(e) => setCategory(e.target.value)} />
                        </div>
                        <button className="btn btn-success" onClick={(e) => saveOrUpdateExpense(e)}>Save</button>
                        <Link to="/expenses" className="btn btn-danger ms-2">Cancel</Link>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddExpenseComponent;
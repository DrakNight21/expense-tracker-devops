import React from 'react';
import { Link } from 'react-router-dom';

const HeaderComponent = () => {
    return (
        <div>
            <header>
                <nav className="navbar navbar-expand-md navbar-dark bg-dark px-4 shadow">
                    <div className="container-fluid">
                        <Link to="/" className="navbar-brand fw-bold text-uppercase">
                            💸 Smart Expense Tracker
                        </Link>
                        
                        <div className="collapse navbar-collapse">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item">
                                    <Link to="/expenses" className="nav-link active">Dashboard</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/add-expense" className="nav-link">Add Expense</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    );
}

export default HeaderComponent;
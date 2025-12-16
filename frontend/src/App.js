import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HeaderComponent from './components/HeaderComponent'; // Import the Header
import ListExpenseComponent from './components/ListExpenseComponent';
import AddExpenseComponent from './components/AddExpenseComponent';
import FooterComponent from './components/FooterComponent';

function App() {
  return (
    <div className='app-container'>
      <Router>
        <HeaderComponent /> {/* Header sits outside Routes so it's always visible */}
        
        <div className="container content-wrap pb-5 mt-4">
          <Routes>
            <Route path="/" element={<ListExpenseComponent />} />
            <Route path="/expenses" element={<ListExpenseComponent />} />
            <Route path="/add-expense" element={<AddExpenseComponent />} />
            <Route path="/edit-expense/:id" element={<AddExpenseComponent />} />
          </Routes>
        </div>
        <FooterComponent />
      </Router>
    </div>
  );
}

export default App;
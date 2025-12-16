import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
// View expense feature updated


// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const ExpensePieChart = ({ expenses }) => {

    // Helper: Group expenses by category
    const processData = () => {
        const categoryTotals = {};
        
        expenses.forEach(expense => {
            const cat = expense.category || 'Uncategorized';
            const amt = expense.amount;
            if (categoryTotals[cat]) {
                categoryTotals[cat] += amt;
            } else {
                categoryTotals[cat] = amt;
            }
        });

        return {
            labels: Object.keys(categoryTotals),
            datasets: [
                {
                    label: 'Expenses',
                    data: Object.values(categoryTotals),
                    backgroundColor: [
                        '#FF6384', // Red
                        '#36A2EB', // Blue
                        '#FFCE56', // Yellow
                        '#4BC0C0', // Teal
                        '#9966FF', // Purple
                        '#FF9F40', // Orange
                    ],
                    borderColor: '#fff',
                    borderWidth: 2,
                },
            ],
        };
    };

    const chartData = processData();

    // Chart Options
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
            }
        }
    };

    return (
        <div className="card shadow-sm" style={{ height: '100%' }}>
            <div className="card-header fw-bold text-secondary">
                Spending Breakdown
            </div>
            <div className="card-body d-flex align-items-center justify-content-center">
                {expenses.length > 0 ? (
                    <div style={{ width: '100%', maxWidth: '350px' }}>
                        <Pie data={chartData} options={options} />
                    </div>
                ) : (
                    <div className="text-muted text-center py-5">
                        <p>No data to display.</p>
                        <small>Add an expense to see the chart.</small>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpensePieChart;
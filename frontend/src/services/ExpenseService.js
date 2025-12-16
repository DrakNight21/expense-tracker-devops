import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/expenses";

class ExpenseService {
    getAllExpenses() {
        return axios.get(API_BASE_URL);
    }

    createExpense(expense) {
        return axios.post(API_BASE_URL, expense);
    }

    getExpenseById(expenseId) {
        return axios.get(API_BASE_URL + '/' + expenseId);
    }

    updateExpense(expenseId, expense) {
        return axios.put(API_BASE_URL + '/' + expenseId, expense);
    }

    deleteExpense(expenseId) {
        return axios.delete(API_BASE_URL + '/' + expenseId);
    }
}

export default new ExpenseService();
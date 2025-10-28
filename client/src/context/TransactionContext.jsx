import { createContext, useState, useContext } from 'react';
import API from '../utils/axios';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get all incomes
  const getIncomes = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/income');
      setIncomes(data.incomes);
    } catch (error) {
      console.error('Error fetching incomes:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Add income
  const addIncome = async (incomeData) => {
    try {
      const { data } = await API.post('/income', incomeData);
      setIncomes([data.income, ...incomes]);
      return data;
    } catch (error) {
      console.error('Error adding income:', error);
      throw error;
    }
  };

  // Delete income
  const deleteIncome = async (id) => {
    try {
      await API.delete(`/income/${id}`);
      setIncomes(incomes.filter(income => income._id !== id));
    } catch (error) {
      console.error('Error deleting income:', error);
      throw error;
    }
  };

  // Get all expenses
  const getExpenses = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/expense');
      setExpenses(data.expenses);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Add expense
  const addExpense = async (expenseData) => {
    try {
      const { data } = await API.post('/expense', expenseData);
      setExpenses([data.expense, ...expenses]);
      return data;
    } catch (error) {
      console.error('Error adding expense:', error);
      throw error;
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await API.delete(`/expense/${id}`);
      setExpenses(expenses.filter(expense => expense._id !== id));
    } catch (error) {
      console.error('Error deleting expense:', error);
      throw error;
    }
  };

  // Calculate total income
  const totalIncome = incomes.reduce((acc, income) => acc + income.amount, 0);

  // Calculate total expense
  const totalExpense = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  // Calculate balance
  const balance = totalIncome - totalExpense;

  const value = {
    incomes,
    expenses,
    loading,
    getIncomes,
    addIncome,
    deleteIncome,
    getExpenses,
    addExpense,
    deleteExpense,
    totalIncome,
    totalExpense,
    balance
  };

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
};

// Custom hook
export const useTransaction = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransaction must be used within TransactionProvider');
  }
  return context;
};
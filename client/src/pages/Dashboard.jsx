import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTransaction } from '../context/TransactionContext';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  LogOut,
  Plus,
  Trash2,
  Calendar,
  DollarSign
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { 
    incomes, 
    expenses, 
    getIncomes, 
    getExpenses,
    deleteIncome,
    deleteExpense,
    totalIncome, 
    totalExpense, 
    balance,
    loading 
  } = useTransaction();

  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    getIncomes();
    getExpenses();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDeleteIncome = async (id) => {
    if (window.confirm('Are you sure you want to delete this income?')) {
      try {
        await deleteIncome(id);
      } catch (error) {
        alert('Failed to delete income');
      }
    }
  };

  const handleDeleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
      } catch (error) {
        alert('Failed to delete expense');
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Expense Tracker</h1>
              <p className="text-sm text-gray-600">Welcome back, {user?.name}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Balance */}
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-indigo-100">Total Balance</p>
              <Wallet className="w-8 h-8 text-indigo-200" />
            </div>
            <h3 className="text-3xl font-bold">{formatCurrency(balance)}</h3>
          </div>

          {/* Total Income */}
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-100">Total Income</p>
              <TrendingUp className="w-8 h-8 text-green-200" />
            </div>
            <h3 className="text-3xl font-bold">{formatCurrency(totalIncome)}</h3>
            <p className="text-sm text-green-100 mt-1">{incomes.length} transactions</p>
          </div>

          {/* Total Expenses */}
          <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-red-100">Total Expenses</p>
              <TrendingDown className="w-8 h-8 text-red-200" />
            </div>
            <h3 className="text-3xl font-bold">{formatCurrency(totalExpense)}</h3>
            <p className="text-sm text-red-100 mt-1">{expenses.length} transactions</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => navigate('/add-income')}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Income
          </button>
          <button
            onClick={() => navigate('/add-expense')}
            className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('incomes')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'incomes'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Incomes
            </button>
            <button
              onClick={() => setActiveTab('expenses')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'expenses'
                  ? 'text-red-600 border-b-2 border-red-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Expenses
            </button>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                <p className="text-gray-600 mt-4">Loading...</p>
              </div>
            ) : (
              <>
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Incomes</h3>
                      {incomes.slice(0, 5).length > 0 ? (
                        <div className="space-y-3">
                          {incomes.slice(0, 5).map((income) => (
                            <div
                              key={income._id}
                              className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200"
                            >
                              <div>
                                <h4 className="font-semibold text-gray-800">{income.title}</h4>
                                <p className="text-sm text-gray-600">{income.category}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-green-600">{formatCurrency(income.amount)}</p>
                                <p className="text-sm text-gray-600">{formatDate(income.date)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-center py-8">No incomes yet</p>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Expenses</h3>
                      {expenses.slice(0, 5).length > 0 ? (
                        <div className="space-y-3">
                          {expenses.slice(0, 5).map((expense) => (
                            <div
                              key={expense._id}
                              className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                            >
                              <div>
                                <h4 className="font-semibold text-gray-800">{expense.title}</h4>
                                <p className="text-sm text-gray-600">{expense.category}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-red-600">{formatCurrency(expense.amount)}</p>
                                <p className="text-sm text-gray-600">{formatDate(expense.date)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-center py-8">No expenses yet</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Incomes Tab */}
                {activeTab === 'incomes' && (
                  <div>
                    {incomes.length > 0 ? (
                      <div className="space-y-3">
                        {incomes.map((income) => (
                          <div
                            key={income._id}
                            className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200 hover:shadow-md transition-shadow"
                          >
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{income.title}</h4>
                              <p className="text-sm text-gray-600">{income.description || 'No description'}</p>
                              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(income.date)}
                                </span>
                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                  {income.category}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <p className="font-bold text-green-600 text-xl">{formatCurrency(income.amount)}</p>
                              <button
                                onClick={() => handleDeleteIncome(income._id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No incomes yet. Add your first income!</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Expenses Tab */}
                {activeTab === 'expenses' && (
                  <div>
                    {expenses.length > 0 ? (
                      <div className="space-y-3">
                        {expenses.map((expense) => (
                          <div
                            key={expense._id}
                            className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200 hover:shadow-md transition-shadow"
                          >
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{expense.title}</h4>
                              <p className="text-sm text-gray-600">{expense.description || 'No description'}</p>
                              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(expense.date)}
                                </span>
                                <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                                  {expense.category}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <p className="font-bold text-red-600 text-xl">{formatCurrency(expense.amount)}</p>
                              <button
                                onClick={() => handleDeleteExpense(expense._id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <TrendingDown className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No expenses yet. Add your first expense!</p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
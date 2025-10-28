<<<<<<< HEAD
const User = require("../models/User");
const xlsx = require('xlsx');
const Expense = require("../models/Expense");

//Add Expense Source
exports.addExpense = async (req,res) => {
    const userId = req.user.id;

    try{
        const {icon, category, amount,date} = req.body;

        if(!category || !amount || !date){
            return res.status(400).json({message: "All fields are required"});
        }

        const newExpense = new Expense ({
            userId,
            icon,
            category,
            amount,
            date: new Date(date)
        });
        await newExpense.save();
        res.status(200).json(newExpense);
    }catch (error) {
        res.status(500).json({message :"Server Error"});
    }
}
//Get All Expense Source
exports.getAllExpense = async (req,res) => {
    const userId = req.user.id;
    try{
        const expense = await Expense.find({userId}).sort({date:-1});
        res.json(expense);
    }catch (error){
        res.status(500).json({message:"Server Error"});
    }
};
//Delete Expense Source
exports.deleteExpense = async (req,res) => {
    try{
        await Expense.findByIdAndDelete(req.params.id);
        res.json({message: "Expense deleted successfully"});
    }catch (error) {
        res.status(500).json({message:"Server Error"});
    }
};

//Download Excel
exports.downloadExpenseExcel =  async (req,res) => {
    const userId = req.user.id;
    try{
        const expense = await Expense.find({userId}).sort({date:-1});
        
        const data = expense.map((item) =>({
            Category: item.category,
            Amount:item.amount,
            Date:item.date,
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense");
        xlsx.writeFile(wb,'expense_details.xlsx');
        res.download('expense_details.xlsx');
    } catch (error){
        res.status(500).json({message:"Server Error"});
    };
}
=======
const Expense = require('../models/Expense');

// @desc    Add expense
// @route   POST /api/v1/expense
// @access  Private
exports.addExpense = async (req, res) => {
  try {
    const { title, amount, category, description, date } = req.body;

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount,
      category,
      description,
      date
    });

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      expense
    });

  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding expense',
      error: error.message
    });
  }
};

// @desc    Get all expenses for user
// @route   GET /api/v1/expense
// @access  Private
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      expenses
    });

  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching expenses',
      error: error.message
    });
  }
};

// @desc    Delete expense
// @route   DELETE /api/v1/expense/:id
// @access  Private
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    // Make sure user owns the expense
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this expense'
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully'
    });

  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting expense',
      error: error.message
    });
  }
};

// @desc    Get total expense
// @route   GET /api/v1/expense/total
// @access  Private
exports.getTotalExpense = async (req, res) => {
  try {
    const result = await Expense.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const total = result.length > 0 ? result[0].total : 0;

    res.status(200).json({
      success: true,
      total
    });

  } catch (error) {
    console.error('Get total expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Error calculating total expense',
      error: error.message
    });
  }
};
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

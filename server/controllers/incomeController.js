<<<<<<< HEAD
const User = require("../models/User");
const xlsx = require('xlsx');
const Income = require("../models/Income");

//Add Income Source

exports.addIncome = async (req,res) => {
    const userId = req.user.id;
    try{
        const {icon,source,amount, date} = req.body;
        if(!source || !amount || !date){
            return res.status(400).json({message:"All fields are required!!"});
        }  
        const newIncome = new Income ({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        });
        await newIncome.save();
        res.status(200).json(newIncome);
    }catch (error){
        console.error("Add Income error",error)
        res.status(500).json({message: "Server Error"});
    }

}
//Get All Income Source
exports.getAllIncome = async (req,res) => {
    const userId = req.user.id;
    try{
        const income = await Income.find({userId}).sort({date:-1});
        res.json(income);
    }catch (error){
        res.status(500).json({message:"Server Error"});
    }
};
//Delete Income Source
exports.deleteIncome = async (req,res) => {
    const userId = req.user.id;
    console.log("Deleting Income for user:", userId, "with ID:", req.params.id);
    try{
        const income = await Income.findOneAndDelete({ _id: req.params.id, userId });
        if (!income) {
            console.log("Income not found or unauthorized");
            return res.status(404).json({ message: "Income not found or unauthorized" });
        }
        res.json({message:"Income Deleted Successfully"});
    }catch (error) {
        console.error("Delete Income Error:", error);
        res.status(500).json("Server Error");
    }
}

//Download Excel
exports.downloadIncomeExcel =  async (req,res) => {
    const userId = req.user.id;
    try{
        const income = await Income.find({userId}).sort({date:-1});
        
        const data = income.map((item) =>({
            Source:item.source,
            Amount:item.amount,
            Date:item.date,
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Income");
        xlsx.writeFile(wb,'income_details.xlsx');
        res.download('income_details.xlsx');
    } catch (error){
        res.status(500).json({message:"Server Error"});
    };
}
=======
const Income = require('../models/Income');

// @desc    Add income
// @route   POST /api/v1/income
// @access  Private
exports.addIncome = async (req, res) => {
  try {
    const { title, amount, category, description, date } = req.body;

    const income = await Income.create({
      user: req.user.id,
      title,
      amount,
      category,
      description,
      date
    });

    res.status(201).json({
      success: true,
      message: 'Income added successfully',
      income
    });

  } catch (error) {
    console.error('Add income error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding income',
      error: error.message
    });
  }
};

// @desc    Get all incomes for user
// @route   GET /api/v1/income
// @access  Private
exports.getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user.id }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: incomes.length,
      incomes
    });

  } catch (error) {
    console.error('Get incomes error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching incomes',
      error: error.message
    });
  }
};

// @desc    Delete income
// @route   DELETE /api/v1/income/:id
// @access  Private
exports.deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: 'Income not found'
      });
    }

    // Make sure user owns the income
    if (income.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this income'
      });
    }

    await income.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Income deleted successfully'
    });

  } catch (error) {
    console.error('Delete income error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting income',
      error: error.message
    });
  }
};

// @desc    Get total income
// @route   GET /api/v1/income/total
// @access  Private
exports.getTotalIncome = async (req, res) => {
  try {
    const result = await Income.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const total = result.length > 0 ? result[0].total : 0;

    res.status(200).json({
      success: true,
      total
    });

  } catch (error) {
    console.error('Get total income error:', error);
    res.status(500).json({
      success: false,
      message: 'Error calculating total income',
      error: error.message
    });
  }
};
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

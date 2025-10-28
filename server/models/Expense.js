<<<<<<< HEAD
const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
    userId: {type:mongoose.Schema.Types.ObjectId, ref: "User",required :true},
    icon : {type:String},
    category: {type:String, required:true},
    amount :{type:Number,required:true},
    date :{type: Date, default:Date.now},
},{timestamps:true});

module.exports = mongoose.model("Expense",ExpenseSchema);
=======
const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxLength: 50
  },
  amount: {
    type: Number,
    required: [true, 'Please provide an amount'],
    min: [0, 'Amount cannot be negative']
  },
  type: {
    type: String,
    default: 'expense'
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
    default: Date.now
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['food', 'transport', 'entertainment', 'shopping', 'bills', 'health', 'education', 'other']
  },
  description: {
    type: String,
    maxLength: 200
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Expense', expenseSchema);
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

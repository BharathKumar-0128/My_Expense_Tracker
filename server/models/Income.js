const mongoose = require('mongoose');

<<<<<<< HEAD
const IncomeSchema = new mongoose.Schema ({
    userId: {type:mongoose.Schema.Types.ObjectId, ref:"User",required:true},
    icon: {type :String},
    source: {type :String,required:true},
    amount: {type:Number,required:true},
    date: {type:Date, default :Date.now},
}, {timestamps:true});

module.exports = mongoose.model("Income",IncomeSchema);
=======
const incomeSchema = new mongoose.Schema({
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
    default: 'income'
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
    default: Date.now
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['salary', 'freelance', 'business', 'investments', 'other']
  },
  description: {
    type: String,
    maxLength: 200
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Income', incomeSchema);
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

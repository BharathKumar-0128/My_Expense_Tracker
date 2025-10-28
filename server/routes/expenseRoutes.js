<<<<<<< HEAD

const express = require("express");

const{
    addExpense,
    getAllExpense,
    deleteExpense,
    downloadExpenseExcel
} = require("../controllers/expenseController");
const {protect} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add",protect,addExpense);
router.get("/get",protect,getAllExpense);
router.get("/downloadexcel",protect,downloadExpenseExcel);
router.delete("/:id",protect,deleteExpense);
=======
const express = require('express');
const router = express.Router();
const {
  addExpense,
  getExpenses,
  deleteExpense,
  getTotalExpense
} = require('../controllers/expenseController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected
router.use(protect);

router.route('/')
  .post(addExpense)
  .get(getExpenses);

router.get('/total', getTotalExpense);
router.delete('/:id', deleteExpense);
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

module.exports = router;
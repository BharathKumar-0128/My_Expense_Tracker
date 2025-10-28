<<<<<<< HEAD
const express = require("express");

const{
    addIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
} = require("../controllers/incomeController");
const {protect} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add",protect,addIncome);
router.get("/get",protect,getAllIncome);
router.get("/downloadexcel",protect,downloadIncomeExcel);
router.delete("/:id",protect,deleteIncome);
=======
const express = require('express');
const router = express.Router();
const {
  addIncome,
  getIncomes,
  deleteIncome,
  getTotalIncome
} = require('../controllers/incomeController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected
router.use(protect);

router.route('/')
  .post(addIncome)
  .get(getIncomes);

router.get('/total', getTotalIncome);
router.delete('/:id', deleteIncome);
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

module.exports = router;
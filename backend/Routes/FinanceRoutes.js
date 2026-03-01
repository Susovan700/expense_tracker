import express from "express";
import {
  addTransaction,
  getTransactions,
  deleteTransaction,
  getStats,
  updateTransaction, 
} from "../Controller/FinanceController.js";
import authMiddleware from "../Middleware/AuthMiddleware.js";

const router = express.Router();

// Add this line - this fixes the Dashboard 404
router.get("/stats", authMiddleware, getStats);

router.post("/add", authMiddleware, addTransaction);

router.get("/all", authMiddleware, getTransactions);

router.put("/update/:id", authMiddleware, updateTransaction);

// Add this line - this fixes your Delete button
router.delete("/delete/:id", authMiddleware, deleteTransaction);

export default router;
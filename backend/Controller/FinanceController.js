import Transaction from "../Models/TransactionModel.js";

export const addTransaction = async (req, res) => {
  try {
    const { amount, type, category, date, description } = req.body;

    const newTransaction = new Transaction({
      user: req.user,
      amount,
      type,
      category,
      date,
      description,
    });

    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  }
  catch (error) {
    res
      .status(500)
      .json({ message: "Error adding transaction", error: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user }).sort({
      date: -1,
    });
    res.status(200).json(transactions);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching transactions", error: error.message });
  }
};

export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedTransaction = await Transaction.findOneAndUpdate(
            { _id: id, user: req.user },
            updates,
            { new: true } 
        );

        if (!updatedTransaction) {
            return res.status(404).json({ message: "Transaction not found or unauthorized" });
        }

        res.status(200).json(updatedTransaction);
    } catch (error) {
        res.status(500).json({ message: "Error updating transaction", error: error.message });
    }
};

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        
        const deletedTransaction = await Transaction.findOneAndDelete({ 
            _id: id, 
            user: req.user 
        });

        if (!deletedTransaction) {
            return res.status(404).json({ message: "Transaction not found or unauthorized" });
        }

        res.status(200).json({ message: "Transaction deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting transaction" });
    }
};

export const getStats = async (req, res) => {
    try {
        
        const transactions = await Transaction.find({ user: req.user });

        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach(trans => {
            if (trans.type === 'income') {
                totalIncome += trans.amount;
            } else {
                totalExpense += trans.amount;
            }
        });

        res.status(200).json({
            totalBalance: totalIncome - totalExpense,
            income: totalIncome,
            expense: totalExpense,
            transactionCount: transactions.length
        });
    } catch (error) {
        res.status(500).json({ message: "Error calculating stats" });
    }
};
import express from 'express';
import Investment from '../models/Investment.js';
import Transaction from '../models/Transaction.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/dashboard/overview
// @desc    Get dashboard overview data
// @access  Private
router.get('/overview', protect, async (req, res) => {
  try {
    // Get all investments for user
    const investments = await Investment.find({ userId: req.user._id });
    
    // Calculate portfolio metrics
    let totalInvested = 0;
    let currentValue = 0;
    let totalProfitLoss = 0;
    
    investments.forEach(inv => {
      const invested = inv.purchasePrice * inv.quantity;
      const current = inv.currentPrice * inv.quantity;
      totalInvested += invested;
      currentValue += current;
      totalProfitLoss += (current - invested);
    });

    // Get transactions
    const transactions = await Transaction.find({ userId: req.user._id });
    
    // Calculate income and expenses
    let totalIncome = 0;
    let totalExpense = 0;
    
    transactions.forEach(trans => {
      if (trans.type === 'income') {
        totalIncome += trans.amount;
      } else if (trans.type === 'expense') {
        totalExpense += trans.amount;
      }
    });

    // Group investments by type
    const investmentsByType = investments.reduce((acc, inv) => {
      acc[inv.type] = (acc[inv.type] || 0) + (inv.currentPrice * inv.quantity);
      return acc;
    }, {});

    res.json({
      portfolio: {
        totalInvested,
        currentValue,
        totalProfitLoss,
        profitLossPercentage: totalInvested > 0 ? ((totalProfitLoss / totalInvested) * 100).toFixed(2) : 0,
        investmentsCount: investments.length
      },
      finance: {
        totalIncome,
        totalExpense,
        netCashFlow: totalIncome - totalExpense,
        transactionsCount: transactions.length
      },
      investmentsByType
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

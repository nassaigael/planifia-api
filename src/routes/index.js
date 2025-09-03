import express from 'express';
import authRoutes from './auth.routes.js';
import expenseRoutes from './expenses.routes.js';
import incomeRoutes from './incomes.routes.js';
import categoryRoutes from './categories.routes.js';
import receiptRoutes from './receipts.routes.js';
import summaryRoutes from './summary.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/expenses', expenseRoutes);
router.use('/incomes', incomeRoutes);
router.use('/categories', categoryRoutes);
router.use('/receipts', receiptRoutes);
router.use('/summary', summaryRoutes);

export default router;

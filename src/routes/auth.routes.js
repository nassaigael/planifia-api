import express from 'express';
import auth from '../middleware/auth.js';
import { login, proifle, signup } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', auth, proifle);

export default router;

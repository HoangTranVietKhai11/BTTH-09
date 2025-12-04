import express from 'express';
import { getHome, getCalculator, getSignup } from '../controllers/root.c.js';
const router = express.Router();

router.get('/', getHome);
router.get('/calculator', getCalculator);
router.get('/signup', getSignup);

export default router;

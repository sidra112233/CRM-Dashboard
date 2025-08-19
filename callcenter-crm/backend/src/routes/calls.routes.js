import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listCalls, createCall } from '../controllers/calls.controller.js';

const router = Router();
router.get('/', authRequired, listCalls);
router.post('/', authRequired, createCall);
export default router;

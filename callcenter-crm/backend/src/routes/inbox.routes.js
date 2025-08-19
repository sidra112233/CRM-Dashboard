import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listMessages, sendWebchat, demoInbound } from '../controllers/inbox.controller.js';

const router = Router();
router.get('/', authRequired, listMessages);
router.post('/webchat', authRequired, sendWebchat);
router.post('/demo-inbound', demoInbound); // demo endpoint
export default router;

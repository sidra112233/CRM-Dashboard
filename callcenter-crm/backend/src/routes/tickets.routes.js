import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listTickets, createTicket, updateTicket, deleteTicket } from '../controllers/tickets.controller.js';

const router = Router();
router.get('/', authRequired, listTickets);
router.post('/', authRequired, createTicket);
router.put('/:id', authRequired, updateTicket);
router.delete('/:id', authRequired, deleteTicket);
export default router;

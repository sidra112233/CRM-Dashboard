import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listCustomers, createCustomer, updateCustomer, deleteCustomer } from '../controllers/customers.controller.js';

const router = Router();
router.get('/', authRequired, listCustomers);
router.post('/', authRequired, createCustomer);
router.put('/:id', authRequired, updateCustomer);
router.delete('/:id', authRequired, deleteCustomer);
export default router;

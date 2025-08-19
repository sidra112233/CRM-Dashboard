import { Router } from 'express';
import { authRequired, allowRoles } from '../middleware/auth.js';
import { me, listUsers, createUser, updateUser, deleteUser } from '../controllers/users.controller.js';

const router = Router();
router.get('/me', authRequired, me);
router.get('/', authRequired, allowRoles('ADMIN','SUPERVISOR'), listUsers);
router.post('/', authRequired, allowRoles('ADMIN'), createUser);
router.put('/:id', authRequired, allowRoles('ADMIN','SUPERVISOR'), updateUser);
router.delete('/:id', authRequired, allowRoles('ADMIN'), deleteUser);

export default router;

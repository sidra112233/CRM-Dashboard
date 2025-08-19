import { Router } from 'express';
import { authRequired, allowRoles } from '../middleware/auth.js';
import { listTeams, createTeam } from '../controllers/settings.controller.js';

const router = Router();
router.get('/teams', authRequired, listTeams);
router.post('/teams', authRequired, allowRoles('ADMIN'), createTeam);
export default router;

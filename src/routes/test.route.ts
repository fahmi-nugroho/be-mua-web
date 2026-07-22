import { Router } from 'express';
import { getUsers } from '../controllers/test.controller.ts';
import checkAuth from '../middlewares/test.middleware.ts';

const router = Router();

router.get('/', checkAuth, getUsers);

export default router;
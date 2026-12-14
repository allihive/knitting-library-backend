import { Router } from 'express'
import { authenticateToken } from '../auth/auth.middleware'
import { createPattern, deletePattern, getAllPatterns, getPattern, updatePattern } from './patterns.controller'

const router = Router();

router.post('/',authenticateToken, createPattern);
router.get('/', authenticateToken, getAllPatterns);
router.get('/:id', authenticateToken, getPattern);
router.patch('/:id', authenticateToken, updatePattern);
router.delete(':/id', authenticateToken, deletePattern);


export default router;
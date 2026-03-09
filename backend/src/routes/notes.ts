import { Router } from 'express'
import {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,
} from '../controllers/notesController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.get('/', authenticate, getNotes)
router.get('/:id', authenticate, getNote)
router.post('/', authenticate, createNote)
router.put('/:id', authenticate, updateNote)
router.patch('/:id', authenticate, updateNote)
router.patch('/:id/favorite', authenticate, toggleFavorite)
router.delete('/:id', authenticate, deleteNote)

export default router
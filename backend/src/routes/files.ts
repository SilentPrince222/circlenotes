import { Router } from 'express'
import { uploadFiles, getFiles, getFile, deleteFile } from '../controllers/filesController.js'
import { authenticate } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'

const router = Router()

router.post('/upload', authenticate, upload.array('files', 10), uploadFiles)
router.get('/', authenticate, getFiles)
router.get('/:id', authenticate, getFile)
router.delete('/:id', authenticate, deleteFile)

export default router
import { Request, Response } from 'express'
import { queryAll, queryOne, run, generateId } from '../config/database.js'
import { getFilePath, fileExists, deleteFile as deleteFileFromDisk } from '../services/fileService.js'

// Helper to map database row to frontend format
const mapFileToResponse = (row: any) => ({
    id: row.id,
    filename: row.filename,
    originalName: row.original_name,
    mimeType: row.mime_type,
    size: row.size,
    path: row.path,
    userId: row.user_id,
    noteId: row.note_id,
    createdAt: row.created_at
})

export const uploadFiles = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const files = req.files as Express.Multer.File[]

    if (!files || files.length === 0) {
        return res.status(400).json({ message: 'No files uploaded' })
    }

    try {
        const uploadedFiles = []

        for (const file of files) {
            const id = generateId()
            run(
                'INSERT INTO files (id, filename, original_name, mime_type, size, path, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [id, file.filename, file.originalname, file.mimetype, file.size, file.path, userId]
            )

            const uploadedFile = queryOne('SELECT * FROM files WHERE id = ?', [id])
            uploadedFiles.push(mapFileToResponse(uploadedFile))
        }

        res.status(201).json(uploadedFiles)
    } catch (error) {
        console.error('Upload files error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const getFiles = async (req: Request, res: Response) => {
    const userId = (req as any).userId

    try {
        const files = queryAll('SELECT * FROM files WHERE user_id = ? ORDER BY created_at DESC', [userId])
        res.json(files.map(mapFileToResponse))
    } catch (error) {
        console.error('Get files error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const getFile = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const file = queryOne('SELECT * FROM files WHERE id = ? AND user_id = ?', [id, userId])

        if (!file) {
            return res.status(404).json({ message: 'File not found' })
        }

        const filePath = getFilePath(file.filename)

        if (!fileExists(file.filename)) {
            return res.status(404).json({ message: 'File not found on disk' })
        }

        res.download(filePath, file.original_name)
    } catch (error) {
        console.error('Get file error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteFile = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const file = queryOne('SELECT * FROM files WHERE id = ? AND user_id = ?', [id, userId])

        if (!file) {
            return res.status(404).json({ message: 'File not found' })
        }

        // Delete from database
        run('DELETE FROM files WHERE id = ?', [id])

        // Delete from disk
        deleteFileFromDisk(file.filename)

        res.json({ message: 'File deleted' })
    } catch (error) {
        console.error('Delete file error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}
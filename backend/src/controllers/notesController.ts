import { Request, Response } from 'express'
import { pool } from '../config/database.js'

// Helper to map database row to frontend format
const mapNoteToResponse = (row: any) => ({
    id: row.id,
    title: row.title,
    content: row.content,
    userId: row.user_id,
    isFavorite: row.is_favorite,
    category: row.category,
    tags: row.tags || [],
    createdAt: row.created_at,
    updatedAt: row.updated_at
})

export const getNotes = async (req: Request, res: Response) => {
    const userId = (req as any).userId

    try {
        const result = await pool.query(
            'SELECT * FROM notes WHERE user_id = $1 ORDER BY updated_at DESC',
            [userId]
        )
        res.json(result.rows.map(mapNoteToResponse))
    } catch (error) {
        console.error('Get notes error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const getNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const result = await pool.query(
            'SELECT * FROM notes WHERE id = $1 AND user_id = $2',
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Note not found' })
        }

        res.json(mapNoteToResponse(result.rows[0]))
    } catch (error) {
        console.error('Get note error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const createNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { title, content, category, tags } = req.body

    // Validate input
    if (!title || title.trim().length === 0) {
        return res.status(400).json({ message: 'Title is required' })
    }

    try {
        const result = await pool.query(
            'INSERT INTO notes (title, content, user_id, category, tags) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title.trim(), content || '', userId, category || null, tags || []]
        )

        res.status(201).json(mapNoteToResponse(result.rows[0]))
    } catch (error) {
        console.error('Create note error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const updateNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params
    const { title, content, category, tags, isFavorite } = req.body

    try {
        const existingNote = await pool.query(
            'SELECT id FROM notes WHERE id = $1 AND user_id = $2',
            [id, userId]
        )

        if (existingNote.rows.length === 0) {
            return res.status(404).json({ message: 'Note not found' })
        }

        const result = await pool.query(
            `UPDATE notes 
             SET title = COALESCE($1, title),
                 content = COALESCE($2, content),
                 category = COALESCE($3, category),
                 tags = COALESCE($4, tags),
                 is_favorite = COALESCE($5, is_favorite),
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 AND user_id = $7
             RETURNING *`,
            [title, content, category, tags, isFavorite, id, userId]
        )

        res.json(mapNoteToResponse(result.rows[0]))
    } catch (error) {
        console.error('Update note error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const result = await pool.query(
            'DELETE FROM notes WHERE id = $1 AND user_id = $2 RETURNING id',
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Note not found' })
        }

        res.json({ message: 'Note deleted' })
    } catch (error) {
        console.error('Delete note error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const toggleFavorite = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const result = await pool.query(
            `UPDATE notes 
             SET is_favorite = NOT is_favorite, 
                 updated_at = CURRENT_TIMESTAMP 
             WHERE id = $1 AND user_id = $2 
             RETURNING *`,
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Note not found' })
        }

        res.json(mapNoteToResponse(result.rows[0]))
    } catch (error) {
        console.error('Toggle favorite error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}
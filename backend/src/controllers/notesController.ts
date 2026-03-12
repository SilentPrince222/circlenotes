import { Request, Response } from 'express'
import { queryAll, queryOne, run, generateId } from '../config/database.js'

// Helper to map database row to frontend format
const mapNoteToResponse = (row: any) => ({
    id: row.id,
    title: row.title,
    content: row.content,
    userId: row.user_id,
    isFavorite: row.is_favorite === 1,
    category: row.category,
    tags: JSON.parse(row.tags || '[]'),
    createdAt: row.created_at,
    updatedAt: row.updated_at
})

export const getNotes = async (req: Request, res: Response) => {
    const userId = (req as any).userId

    try {
        const notes = queryAll('SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC', [userId])
        res.json(notes.map(mapNoteToResponse))
    } catch (error) {
        console.error('Get notes error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const getNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const note = queryOne('SELECT * FROM notes WHERE id = ? AND user_id = ?', [id, userId])

        if (!note) {
            return res.status(404).json({ message: 'Note not found' })
        }

        res.json(mapNoteToResponse(note))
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
        const id = generateId()
        run(
            'INSERT INTO notes (id, title, content, user_id, category, tags) VALUES (?, ?, ?, ?, ?, ?)',
            [id, title.trim(), content || '', userId, category || null, JSON.stringify(tags || [])]
        )

        const note = queryOne('SELECT * FROM notes WHERE id = ?', [id])

        res.status(201).json(mapNoteToResponse(note))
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
        const existingNote = queryOne('SELECT id FROM notes WHERE id = ? AND user_id = ?', [id, userId])

        if (!existingNote) {
            return res.status(404).json({ message: 'Note not found' })
        }

        // Build dynamic update query
        const updates: string[] = []
        const values: any[] = []

        if (title !== undefined) {
            updates.push('title = ?')
            values.push(title)
        }
        if (content !== undefined) {
            updates.push('content = ?')
            values.push(content)
        }
        if (category !== undefined) {
            updates.push('category = ?')
            values.push(category)
        }
        if (tags !== undefined) {
            updates.push('tags = ?')
            values.push(JSON.stringify(tags))
        }
        if (isFavorite !== undefined) {
            updates.push('is_favorite = ?')
            values.push(isFavorite ? 1 : 0)
        }

        updates.push("updated_at = datetime('now')")
        values.push(id, userId)

        run(
            `UPDATE notes SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
            values
        )

        const note = queryOne('SELECT * FROM notes WHERE id = ?', [id])

        res.json(mapNoteToResponse(note))
    } catch (error) {
        console.error('Update note error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteNote = async (req: Request, res: Response) => {
    const userId = (req as any).userId
    const { id } = req.params

    try {
        const result = run('DELETE FROM notes WHERE id = ? AND user_id = ?', [id, userId])

        if (result.changes === 0) {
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
        const note = queryOne('SELECT * FROM notes WHERE id = ? AND user_id = ?', [id, userId])

        if (!note) {
            return res.status(404).json({ message: 'Note not found' })
        }

        run(
            "UPDATE notes SET is_favorite = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ?",
            [note.is_favorite === 1 ? 0 : 1, id, userId]
        )

        const updatedNote = queryOne('SELECT * FROM notes WHERE id = ?', [id])

        res.json(mapNoteToResponse(updatedNote))
    } catch (error) {
        console.error('Toggle favorite error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}
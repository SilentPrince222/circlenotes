import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../config/database.js'

// Helper to map database row to frontend format
const mapUserToResponse = (row: any) => ({
    id: row.id,
    email: row.email,
    name: row.name,
    createdAt: row.created_at
})

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const register = async (req: Request, res: Response) => {
    const { email, password, name } = req.body

    // Validate input
    if (!email || !password || !name) {
        return res.status(400).json({ message: 'All fields are required' })
    }

    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email format' })
    }

    if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    if (name.trim().length === 0) {
        return res.status(400).json({ message: 'Name is required' })
    }

    try {
        // Check if user exists
        const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()])

        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const result = await pool.query(
            'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING *',
            [email.toLowerCase(), hashedPassword, name.trim()]
        )

        const user = result.rows[0]

        // Generate token
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '7d' })

        res.status(201).json({ token, user: mapUserToResponse(user) })
    } catch (error) {
        console.error('Register error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' })
    }

    try {
        // Find user
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()])

        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

        const user = result.rows[0]

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password)

        if (!isValidPassword) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

        // Generate token
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '7d' })

        res.json({
            token,
            user: mapUserToResponse(user),
        })
    } catch (error) {
        console.error('Login error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const getMe = async (req: Request, res: Response) => {
    const userId = (req as any).userId

    try {
        const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId])

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' })
        }

        res.json(mapUserToResponse(result.rows[0]))
    } catch (error) {
        console.error('Get me error:', error)
        res.status(500).json({ message: 'Server error' })
    }
}
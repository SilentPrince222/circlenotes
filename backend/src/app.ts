import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { pool } from './config/database.js'
import authRoutes from './routes/auth.js'
import notesRoutes from './routes/notes.js'
import filesRoutes from './routes/files.js'
import { ensureUploadsDir } from './services/fileService.js'

dotenv.config()

// Validate required environment variables
if (!process.env.JWT_SECRET) {
    console.error('❌ JWT_SECRET is required in environment variables')
    process.exit(1)
}

if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is required in environment variables')
    process.exit(1)
}

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
}))
app.use(express.json())

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/notes', notesRoutes)
app.use('/api/files', filesRoutes)

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

// Initialize database and start server
async function startServer() {
    try {
        // Ensure uploads directory exists
        ensureUploadsDir()
        console.log('✅ Uploads directory ready')

        // Test database connection
        await pool.query('SELECT NOW()')
        console.log('✅ Database connected')

        // Create tables if they don't exist
        await createTables()
        console.log('✅ Tables created/verified')

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`)
        })
    } catch (error) {
        console.error('❌ Failed to start server:', error)
        process.exit(1)
    }
}

async function createTables() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            name VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS notes (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            title VARCHAR(255) NOT NULL,
            content TEXT,
            user_id UUID REFERENCES users(id) ON DELETE CASCADE,
            is_favorite BOOLEAN DEFAULT FALSE,
            category VARCHAR(100),
            tags TEXT[],
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS files (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            filename VARCHAR(255) NOT NULL,
            original_name VARCHAR(255) NOT NULL,
            mime_type VARCHAR(100) NOT NULL,
            size BIGINT NOT NULL,
            path VARCHAR(500) NOT NULL,
            user_id UUID REFERENCES users(id) ON DELETE CASCADE,
            note_id UUID REFERENCES notes(id) ON DELETE SET NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `)
}

startServer()
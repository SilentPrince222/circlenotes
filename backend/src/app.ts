import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { initDatabase } from './config/database.js'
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

        // Initialize database
        await initDatabase()
        console.log('✅ Database initialized')

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`)
        })
    } catch (error) {
        console.error('❌ Failed to start server:', error)
        process.exit(1)
    }
}

startServer()
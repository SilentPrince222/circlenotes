import initSqlJs, { Database, SqlJsStatic } from 'sql.js'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Database file path
const dbPath = path.join(__dirname, '../../data/circlenotes.db')
const dataDir = path.join(__dirname, '../../data')

let db: Database
let SQL: SqlJsStatic

// Initialize database
export async function initDatabase() {
    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true })
    }

    // Initialize SQL.js
    SQL = await initSqlJs()

    // Load existing database or create new one
    if (fs.existsSync(dbPath)) {
        const buffer = fs.readFileSync(dbPath)
        db = new SQL.Database(buffer)
    } else {
        db = new SQL.Database()
    }

    // Enable foreign keys
    db.run('PRAGMA foreign_keys = ON')

    // Create tables
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT NOT NULL,
            created_at TEXT DEFAULT (datetime('now'))
        )
    `)

    db.run(`
        CREATE TABLE IF NOT EXISTS notes (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            content TEXT,
            user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
            is_favorite INTEGER DEFAULT 0,
            category TEXT,
            tags TEXT DEFAULT '[]',
            created_at TEXT DEFAULT (datetime('now')),
            updated_at TEXT DEFAULT (datetime('now'))
        )
    `)

    db.run(`
        CREATE TABLE IF NOT EXISTS files (
            id TEXT PRIMARY KEY,
            filename TEXT NOT NULL,
            original_name TEXT NOT NULL,
            mime_type TEXT NOT NULL,
            size INTEGER NOT NULL,
            path TEXT NOT NULL,
            user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
            note_id TEXT REFERENCES notes(id) ON DELETE SET NULL,
            created_at TEXT DEFAULT (datetime('now'))
        )
    `)

    saveDatabase()
}

// Save database to file
export function saveDatabase() {
    const data = db.export()
    const buffer = Buffer.from(data)
    fs.writeFileSync(dbPath, buffer)
}

// Helper function to generate UUID
export function generateId(): string {
    return crypto.randomUUID()
}

// Query helper - returns array of objects
export function queryAll<T = any>(sql: string, params: any[] = []): T[] {
    const stmt = db.prepare(sql)
    stmt.bind(params)

    const results: T[] = []
    while (stmt.step()) {
        const row = stmt.getAsObject()
        results.push(row as T)
    }
    stmt.free()
    return results
}

// Query helper - returns single object or undefined
export function queryOne<T = any>(sql: string, params: any[] = []): T | undefined {
    const results = queryAll<T>(sql, params)
    return results[0]
}

// Run helper - for INSERT, UPDATE, DELETE
export function run(sql: string, params: any[] = []): { changes: number; lastInsertRowId: number } {
    db.run(sql, params)
    saveDatabase()
    return {
        changes: db.getRowsModified(),
        lastInsertRowId: Number(db.exec('SELECT last_insert_rowid()')[0]?.values[0]?.[0] || 0)
    }
}
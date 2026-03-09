import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Get uploads directory relative to project root
const uploadsDir = path.join(__dirname, '../../uploads')

export const getUploadsDir = (): string => {
    return uploadsDir
}

export const ensureUploadsDir = () => {
    if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true })
    }
}

export const deleteFile = (filename: string): boolean => {
    const filePath = path.join(uploadsDir, filename)

    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
        return true
    }

    return false
}

export const fileExists = (filename: string): boolean => {
    const filePath = path.join(uploadsDir, filename)
    return fs.existsSync(filePath)
}

export const getFilePath = (filename: string): string => {
    return path.join(uploadsDir, filename)
}
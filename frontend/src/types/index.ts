export interface Note {
    id: string
    title: string
    content: string
    userId: string
    isFavorite: boolean
    category?: string
    tags: string[]
    createdAt: string
    updatedAt: string
}

export interface User {
    id: string
    email: string
    name: string
    createdAt?: string
}

export interface NoteFile {
    id: string
    filename: string
    originalName: string
    mimeType: string
    size: number
    path: string
    userId: string
    noteId?: string
    createdAt: string
}

export interface AuthResponse {
    token: string
    user: User
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterCredentials {
    email: string
    password: string
    name: string
}

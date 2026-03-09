export interface Note {
    id: string
    title: string
    content: string
    user_id: string
    is_favorite: boolean
    category: string | null
    tags: string[]
    created_at: Date
    updated_at: Date
}

export interface NoteResponse {
    id: string
    title: string
    content: string
    userId: string
    isFavorite: boolean
    category: string | null
    tags: string[]
    createdAt: Date
    updatedAt: Date
}
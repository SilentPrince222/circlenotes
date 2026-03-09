export interface File {
    id: string
    filename: string
    original_name: string
    mime_type: string
    size: number
    path: string
    user_id: string
    note_id: string | null
    created_at: Date
}

export interface FileResponse {
    id: string
    filename: string
    originalName: string
    mimeType: string
    size: number
    path: string
    userId: string
    noteId: string | null
    createdAt: Date
}
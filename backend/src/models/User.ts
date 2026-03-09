export interface User {
    id: string
    email: string
    name: string
    password: string
    created_at: Date
}

export interface UserResponse {
    id: string
    email: string
    name: string
    createdAt: Date
}
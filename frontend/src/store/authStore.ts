import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../services/api'

interface User {
    id: string
    email: string
    name: string
}

interface AuthState {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    login: (email: string, password: string) => Promise<void>
    register: (email: string, password: string, name: string) => Promise<void>
    logout: () => void
    checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: async (email: string, password: string) => {
                const response = await api.post('/auth/login', { email, password })
                const { token, user } = response.data
                set({ token, user, isAuthenticated: true })
            },

            register: async (email: string, password: string, name: string) => {
                const response = await api.post('/auth/register', { email, password, name })
                const { token, user } = response.data
                set({ token, user, isAuthenticated: true })
            },

            logout: () => {
                set({ user: null, token: null, isAuthenticated: false })
            },

            checkAuth: async () => {
                const token = useAuthStore.getState().token
                if (token) {
                    try {
                        const response = await api.get('/auth/me')
                        set({ user: response.data, isAuthenticated: true })
                    } catch {
                        set({ user: null, token: null, isAuthenticated: false })
                    }
                }
            },
        }),
        {
            name: 'auth-storage',
        }
    )
)

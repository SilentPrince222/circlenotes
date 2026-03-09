import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
})

// Add token to requests — read from zustand-persist storage
api.interceptors.request.use((config) => {
    try {
        const stored = localStorage.getItem('auth-storage')
        if (stored) {
            const parsed = JSON.parse(stored)
            const token = parsed?.state?.token
            if (token) {
                config.headers.Authorization = `Bearer ${token}`
            }
        }
    } catch {
        // ignore parse errors
    }
    return config
})

// Handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth-storage')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default api

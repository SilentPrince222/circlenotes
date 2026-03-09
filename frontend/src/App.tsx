import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import EditorPage from './pages/EditorPage'
import Settings from './pages/Settings'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import { useAuthStore } from './store/authStore'

function App() {
    const { isAuthenticated, checkAuth } = useAuthStore()

    // Validate token on app startup
    useEffect(() => {
        checkAuth()
    }, [checkAuth])

    return (
        <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                        path="/dashboard"
                        element={isAuthenticated ? <Dashboard /> : <Login />}
                    />
                    <Route
                        path="/editor/:id?"
                        element={isAuthenticated ? <EditorPage /> : <Login />}
                    />
                    <Route
                        path="/settings"
                        element={isAuthenticated ? <Settings /> : <Login />}
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App

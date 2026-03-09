import { useNavigate } from 'react-router-dom'
import CircleNav from '../components/CircleNav/CircleNav'
import { useAuthStore } from '../store/authStore'

const sections = [
    { id: 'notes', icon: '📝', label: 'Конспекты', path: '/dashboard' },
    { id: 'create', icon: '✏️', label: 'Создать', path: '/editor' },
    { id: 'files', icon: '📄', label: 'Файлы', path: '/dashboard?tab=files' },
    { id: 'search', icon: '🔍', label: 'Поиск', path: '/dashboard?tab=search' },
    { id: 'favorites', icon: '⭐', label: 'Избранное', path: '/dashboard?tab=favorites' },
    { id: 'settings', icon: '⚙️', label: 'Настройки', path: '/settings' },
]

export default function Home() {
    const navigate = useNavigate()
    const { isAuthenticated } = useAuthStore()

    const handleSectionClick = (section: { id: string; path: string }) => {
        if (!isAuthenticated && section.id !== 'notes') {
            navigate('/login')
            return
        }
        navigate(section.path)
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
                    CircleNotes
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                    Управляйте конспектами с помощью круговой навигации
                </p>
            </div>

            <CircleNav
                sections={sections}
                onSectionClick={handleSectionClick}
            />

            <div className="mt-8">
                {!isAuthenticated && (
                    <div className="flex gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                        >
                            Войти
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="px-6 py-2 bg-white text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                        >
                            Регистрация
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

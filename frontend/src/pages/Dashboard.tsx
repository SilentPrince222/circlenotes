import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import NoteList from '../components/Notes/NoteList'
import FileUpload from '../components/FileUpload/FileUpload'
import api from '../services/api'
import type { Note } from '../types'

export default function Dashboard() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const { user, logout } = useAuthStore()
    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')

    const tab = searchParams.get('tab') || 'notes'

    useEffect(() => {
        fetchNotes()
    }, [])

    const fetchNotes = async () => {
        try {
            const response = await api.get('/notes')
            setNotes(response.data)
        } catch (error) {
            console.error('Failed to fetch notes:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleNoteClick = (note: Note) => {
        navigate(`/editor/${note.id}`)
    }

    const handleDeleteNote = async (id: string) => {
        try {
            await api.delete(`/notes/${id}`)
            setNotes(notes.filter(n => n.id !== id))
        } catch (error) {
            console.error('Failed to delete note:', error)
        }
    }

    const toggleFavorite = async (id: string) => {
        try {
            const response = await api.patch(`/notes/${id}/favorite`)
            setNotes(notes.map(n =>
                n.id === id ? { ...n, isFavorite: response.data.isFavorite } : n
            ))
        } catch (error) {
            console.error('Failed to toggle favorite:', error)
        }
    }

    const renderContent = () => {
        switch (tab) {
            case 'files':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Файлы</h2>
                        <FileUpload />
                    </div>
                )
            case 'search':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Поиск</h2>
                        <div className="mb-4">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Поиск по конспектам..."
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                            />
                        </div>
                        <NoteList
                            notes={notes.filter(n =>
                                n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                n.content.replace(/<[^>]*>/g, '').toLowerCase().includes(searchQuery.toLowerCase())
                            )}
                            onNoteClick={handleNoteClick}
                            onDelete={handleDeleteNote}
                            onToggleFavorite={toggleFavorite}
                        />
                    </div>
                )
            case 'favorites':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Избранное</h2>
                        <NoteList
                            notes={notes.filter(n => n.isFavorite)}
                            onNoteClick={handleNoteClick}
                            onDelete={handleDeleteNote}
                            onToggleFavorite={toggleFavorite}
                        />
                    </div>
                )
            default:
                return (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">Конспекты</h2>
                            <button
                                onClick={() => navigate('/editor')}
                                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                            >
                                + Новый конспект
                            </button>
                        </div>
                        {loading ? (
                            <div className="text-center py-8">Загрузка...</div>
                        ) : (
                            <NoteList
                                notes={notes}
                                onNoteClick={handleNoteClick}
                                onDelete={handleDeleteNote}
                                onToggleFavorite={toggleFavorite}
                            />
                        )}
                    </div>
                )
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1
                        className="text-xl font-bold cursor-pointer"
                        onClick={() => navigate('/')}
                    >
                        CircleNotes
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 dark:text-gray-300">
                            {user?.name}
                        </span>
                        <button
                            onClick={logout}
                            className="text-gray-600 dark:text-gray-300 hover:text-red-600"
                        >
                            Выйти
                        </button>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {renderContent()}
            </main>
        </div>
    )
}

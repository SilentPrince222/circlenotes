import { useNavigate } from 'react-router-dom'
import type { Note } from '../../types'

interface NoteViewProps {
    note: Note
    onEdit: () => void
    onDelete: () => void
    onToggleFavorite: () => void
}

export default function NoteView({ note, onEdit, onDelete, onToggleFavorite }: NoteViewProps) {
    const navigate = useNavigate()

    const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <h1 className="text-2xl font-bold">{note.title || 'Без названия'}</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Обновлено: {formatDate(note.updatedAt)}
                    </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                    <button
                        onClick={onToggleFavorite}
                        className="text-2xl"
                        title={note.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                    >
                        {note.isFavorite ? '⭐' : '☆'}
                    </button>
                    <button
                        onClick={onEdit}
                        className="px-3 py-1 bg-sky-600 text-white rounded-lg hover:bg-sky-700 text-sm"
                    >
                        Редактировать
                    </button>
                    <button
                        onClick={onDelete}
                        className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                    >
                        Удалить
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-3 py-1 border rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        ← Назад
                    </button>
                </div>
            </div>

            {/* Tags */}
            {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {note.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 rounded-full text-xs"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Content */}
            <div
                className="prose dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: note.content }}
            />
        </div>
    )
}

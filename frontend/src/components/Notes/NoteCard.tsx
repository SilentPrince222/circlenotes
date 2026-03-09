import type { Note } from '../../types'

interface NoteCardProps {
    note: Note
    onClick: () => void
    onDelete: () => void
    onToggleFavorite: () => void
}

export default function NoteCard({ note, onClick, onDelete, onToggleFavorite }: NoteCardProps) {
    const getPreview = (content: string) => {
        // Remove HTML tags and get text preview
        const text = content.replace(/<[^>]*>/g, '').trim()
        return text.length > 100 ? text.substring(0, 100) + '...' : text
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        })
    }

    return (
        <div
            className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer"
            onClick={onClick}
        >
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg truncate flex-1">
                        {note.title || 'Без названия'}
                    </h3>
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            onToggleFavorite()
                        }}
                        className="text-xl ml-2"
                    >
                        {note.isFavorite ? '⭐' : '☆'}
                    </button>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {getPreview(note.content) || 'Пустой конспект'}
                </p>

                <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{formatDate(note.updatedAt)}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            onDelete()
                        }}
                        className="text-red-500 hover:text-red-700"
                    >
                        Удалить
                    </button>
                </div>
            </div>
        </div>
    )
}

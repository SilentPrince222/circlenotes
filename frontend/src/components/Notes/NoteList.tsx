import NoteCard from './NoteCard'
import type { Note } from '../../types'

interface NoteListProps {
    notes: Note[]
    onNoteClick: (note: Note) => void
    onDelete: (id: string) => void
    onToggleFavorite: (id: string) => void
}

export default function NoteList({ notes, onNoteClick, onDelete, onToggleFavorite }: NoteListProps) {
    if (notes.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                <p>Конспектов пока нет</p>
                <p className="text-sm mt-2">Создайте свой первый конспект!</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map((note) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onClick={() => onNoteClick(note)}
                    onDelete={() => onDelete(note.id)}
                    onToggleFavorite={() => onToggleFavorite(note.id)}
                />
            ))}
        </div>
    )
}

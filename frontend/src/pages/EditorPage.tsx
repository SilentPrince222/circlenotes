import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Toolbar from '../components/NoteEditor/Toolbar'
import api from '../services/api'
import type { Note } from '../types'

export default function EditorPage() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const [title, setTitle] = useState('')
    const [saving, setSaving] = useState(false)
    const [lastSaved, setLastSaved] = useState<Date | null>(null)

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Начните писать ваш конспект...',
            }),
        ],
        content: '',
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[300px] p-4',
            },
        },
    })

    useEffect(() => {
        if (id && editor) {
            fetchNote()
        }
    }, [id, editor])

    const fetchNote = async () => {
        try {
            const response = await api.get(`/notes/${id}`)
            const note: Note = response.data
            setTitle(note.title)
            if (editor) {
                editor.commands.setContent(note.content)
            }
        } catch (error) {
            console.error('Failed to fetch note:', error)
        }
    }

    const saveNote = useCallback(async () => {
        if (!editor || saving) return

        setSaving(true)
        try {
            const content = editor.getHTML()
            const noteData = {
                title: title || 'Без названия',
                content,
            }

            if (id) {
                await api.put(`/notes/${id}`, noteData)
            } else {
                const response = await api.post('/notes', noteData)
                navigate(`/editor/${response.data.id}`, { replace: true })
            }

            setLastSaved(new Date())
        } catch (error) {
            console.error('Failed to save note:', error)
        } finally {
            setSaving(false)
        }
    }, [editor, title, id, navigate, saving])

    // Auto-save every 30 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            if (editor && title) {
                saveNote()
            }
        }, 30000)

        return () => clearInterval(interval)
    }, [editor, title, saveNote])

    const handleBack = () => {
        saveNote()
        navigate('/dashboard')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow">
                <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleBack}
                            className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                        >
                            ← Назад
                        </button>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Название конспекта..."
                            className="text-xl font-semibold bg-transparent border-none focus:outline-none dark:text-white"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        {saving ? (
                            <span className="text-gray-500">Сохранение...</span>
                        ) : lastSaved ? (
                            <span className="text-gray-500 text-sm">
                                Сохранено в {lastSaved.toLocaleTimeString()}
                            </span>
                        ) : null}
                        <button
                            onClick={saveNote}
                            disabled={saving}
                            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                        >
                            Сохранить
                        </button>
                    </div>
                </div>
            </header>

            {/* Editor */}
            <main className="max-w-4xl mx-auto px-4 py-8">
                <Toolbar editor={editor} />
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mt-4">
                    <EditorContent editor={editor} />
                </div>
            </main>
        </div>
    )
}

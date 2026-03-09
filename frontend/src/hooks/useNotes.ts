import { useState, useCallback } from 'react'
import api from '../services/api'
import type { Note } from '../types'

export function useNotes() {
    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchNotes = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await api.get('/notes')
            setNotes(response.data)
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch notes')
        } finally {
            setLoading(false)
        }
    }, [])

    const createNote = useCallback(async (note: { title: string; content?: string }) => {
        setLoading(true)
        setError(null)
        try {
            const response = await api.post('/notes', note)
            setNotes(prev => [response.data, ...prev])
            return response.data
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create note')
            throw err
        } finally {
            setLoading(false)
        }
    }, [])

    const updateNote = useCallback(async (id: string, updates: Partial<Note>) => {
        setLoading(true)
        setError(null)
        try {
            const response = await api.put(`/notes/${id}`, updates)
            setNotes(prev => prev.map(n => n.id === id ? response.data : n))
            return response.data
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update note')
            throw err
        } finally {
            setLoading(false)
        }
    }, [])

    const deleteNote = useCallback(async (id: string) => {
        setLoading(true)
        setError(null)
        try {
            await api.delete(`/notes/${id}`)
            setNotes(prev => prev.filter(n => n.id !== id))
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to delete note')
            throw err
        } finally {
            setLoading(false)
        }
    }, [])

    const toggleFavorite = useCallback(async (id: string) => {
        setError(null)
        try {
            const response = await api.patch(`/notes/${id}/favorite`)
            setNotes(prev => prev.map(n => n.id === id ? response.data : n))
            return response.data
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to toggle favorite')
            throw err
        }
    }, [])

    return {
        notes,
        loading,
        error,
        fetchNotes,
        createNote,
        updateNote,
        deleteNote,
        toggleFavorite,
    }
}
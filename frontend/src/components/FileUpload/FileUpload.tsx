import { useState, useEffect } from 'react'
import api from '../../services/api'
import type { NoteFile } from '../../types'

export default function FileUpload() {
    const [uploading, setUploading] = useState(false)
    const [files, setFiles] = useState<NoteFile[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Load existing files on mount
    useEffect(() => {
        fetchFiles()
    }, [])

    const fetchFiles = async () => {
        try {
            const response = await api.get('/files')
            setFiles(response.data)
        } catch (err) {
            console.error('Failed to fetch files:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files
        if (!selectedFiles || selectedFiles.length === 0) return

        setError(null)
        setUploading(true)

        try {
            const formData = new FormData()
            for (let i = 0; i < selectedFiles.length; i++) {
                formData.append('files', selectedFiles[i])
            }

            const response = await api.post('/files/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            })

            setFiles([...files, ...response.data])
        } catch (err: any) {
            setError(err.response?.data?.message || 'Ошибка при загрузке файлов')
            console.error(err)
        } finally {
            setUploading(false)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await api.delete(`/files/${id}`)
            setFiles(files.filter(f => f.id !== id))
        } catch (err) {
            console.error('Failed to delete file:', err)
        }
    }

    const handleDownload = async (file: NoteFile) => {
        try {
            const response = await api.get(`/files/${file.id}`, {
                responseType: 'blob'
            })
            const url = window.URL.createObjectURL(new Blob([response.data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', file.originalName)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(url)
        } catch (err) {
            console.error('Failed to download file:', err)
        }
    }

    const formatSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    return (
        <div>
            {/* Upload Area */}
            <div className="mb-6">
                <label className="block">
                    <div className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${uploading
                            ? 'border-gray-300 bg-gray-50 dark:bg-gray-700'
                            : 'border-gray-300 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700'
                        }
          `}>
                        <input
                            type="file"
                            multiple
                            accept=".pdf,.txt"
                            onChange={handleFileChange}
                            disabled={uploading}
                            className="hidden"
                        />
                        <div className="text-4xl mb-2">📄</div>
                        <p className="text-gray-600 dark:text-gray-300">
                            {uploading ? 'Загрузка...' : 'Перетащите файлы сюда или нажмите для выбора'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Поддерживаются PDF и TXT файлы (макс. 10MB)
                        </p>
                    </div>
                </label>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg dark:bg-red-900 dark:text-red-200">
                    {error}
                </div>
            )}

            {/* Files List */}
            {loading ? (
                <div className="text-center py-4 text-gray-500">Загрузка файлов...</div>
            ) : files.length > 0 ? (
                <div>
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Загруженные файлы</h3>
                    <div className="space-y-2">
                        {files.map((file) => (
                            <div
                                key={file.id}
                                className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg shadow"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">
                                        {file.mimeType === 'application/pdf' ? '📕' : '📄'}
                                    </span>
                                    <div>
                                        <p className="font-medium dark:text-white">{file.originalName}</p>
                                        <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleDownload(file)}
                                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400"
                                    >
                                        Скачать
                                    </button>
                                    <button
                                        onClick={() => handleDelete(file.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-4 text-gray-500">
                    <p>Файлов пока нет</p>
                    <p className="text-sm mt-1">Загрузите свой первый файл!</p>
                </div>
            )}
        </div>
    )
}
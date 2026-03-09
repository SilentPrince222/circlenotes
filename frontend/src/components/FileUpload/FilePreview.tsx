import type { NoteFile } from '../../types'

interface FilePreviewProps {
    file: NoteFile
    onDelete: () => void
}

const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export default function FilePreview({ file, onDelete }: FilePreviewProps) {
    const isPdf = file.mimeType === 'application/pdf'

    return (
        <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg shadow">
            <div className="flex items-center gap-3">
                <span className="text-2xl">{isPdf ? '📕' : '📄'}</span>
                <div>
                    <p className="font-medium truncate max-w-xs">{file.originalName}</p>
                    <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <a
                    href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/files/${file.id}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500 hover:text-sky-700 text-sm"
                >
                    Открыть
                </a>
                <button
                    onClick={onDelete}
                    className="text-red-500 hover:text-red-700 text-sm"
                >
                    Удалить
                </button>
            </div>
        </div>
    )
}

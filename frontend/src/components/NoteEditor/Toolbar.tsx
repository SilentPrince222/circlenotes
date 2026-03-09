import { Editor } from '@tiptap/react'

interface ToolbarProps {
    editor: Editor | null
}

export default function Toolbar({ editor }: ToolbarProps) {
    if (!editor) return null

    const buttons = [
        {
            icon: 'B',
            title: 'Жирный',
            action: () => editor.chain().focus().toggleBold().run(),
            isActive: editor.isActive('bold'),
        },
        {
            icon: 'I',
            title: 'Курсив',
            action: () => editor.chain().focus().toggleItalic().run(),
            isActive: editor.isActive('italic'),
        },
        {
            icon: 'S',
            title: 'Зачёркнутый',
            action: () => editor.chain().focus().toggleStrike().run(),
            isActive: editor.isActive('strike'),
        },
        {
            type: 'divider',
        },
        {
            icon: 'H1',
            title: 'Заголовок 1',
            action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
            isActive: editor.isActive('heading', { level: 1 }),
        },
        {
            icon: 'H2',
            title: 'Заголовок 2',
            action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
            isActive: editor.isActive('heading', { level: 2 }),
        },
        {
            type: 'divider',
        },
        {
            icon: '•',
            title: 'Маркированный список',
            action: () => editor.chain().focus().toggleBulletList().run(),
            isActive: editor.isActive('bulletList'),
        },
        {
            icon: '1.',
            title: 'Нумерованный список',
            action: () => editor.chain().focus().toggleOrderedList().run(),
            isActive: editor.isActive('orderedList'),
        },
        {
            type: 'divider',
        },
        {
            icon: '«»',
            title: 'Цитата',
            action: () => editor.chain().focus().toggleBlockquote().run(),
            isActive: editor.isActive('blockquote'),
        },
        {
            icon: '<>',
            title: 'Код',
            action: () => editor.chain().focus().toggleCodeBlock().run(),
            isActive: editor.isActive('codeBlock'),
        },
    ]

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-2 flex flex-wrap gap-1">
            {buttons.map((button, index) => {
                if (button.type === 'divider') {
                    return (
                        <div key={index} className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
                    )
                }

                return (
                    <button
                        key={index}
                        onClick={button.action}
                        title={button.title}
                        className={`
              px-3 py-1 rounded text-sm font-medium transition-colors
              ${button.isActive
                                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                            }
            `}
                    >
                        {button.icon}
                    </button>
                )
            })}
        </div>
    )
}

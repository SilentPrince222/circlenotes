import { useEditor, EditorContent } from '@tiptap/react'
import Toolbar from './Toolbar'
import { defaultExtensions } from './extensions'

interface EditorProps {
    content: string
    onChange: (html: string) => void
}

export default function Editor({ content, onChange }: EditorProps) {
    const editor = useEditor({
        extensions: defaultExtensions,
        content,
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg mx-auto focus:outline-none min-h-[300px] p-4',
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
    })

    return (
        <div>
            <Toolbar editor={editor} />
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mt-4">
                <EditorContent editor={editor} />
            </div>
        </div>
    )
}

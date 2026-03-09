import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'

export const defaultExtensions = [
    StarterKit,
    Placeholder.configure({
        placeholder: 'Начните писать ваш конспект...',
    }),
]

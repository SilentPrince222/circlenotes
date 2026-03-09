interface NavSectorProps {
    icon: string
    label: string
    isActive: boolean
    x: number
    y: number
    rotation: number
    onClick: () => void
}

export default function NavSector({ icon, label, isActive, x, y, rotation, onClick }: NavSectorProps) {
    return (
        <g
            transform={`translate(${x}, ${y})`}
            className="cursor-pointer"
            onClick={onClick}
        >
            <text
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-2xl select-none transition-transform ${isActive ? 'scale-125' : ''}`}
                style={{ transform: `rotate(${-rotation}deg) ${isActive ? 'scale(1.25)' : ''}` }}
            >
                {icon}
            </text>
            <text
                textAnchor="middle"
                dominantBaseline="middle"
                dy="1.5em"
                className={`text-xs font-medium select-none ${isActive ? 'fill-primary-600 dark:fill-primary-400' : 'fill-gray-700 dark:fill-gray-200'}`}
                style={{ transform: `rotate(${-rotation}deg)` }}
            >
                {label}
            </text>
        </g>
    )
}

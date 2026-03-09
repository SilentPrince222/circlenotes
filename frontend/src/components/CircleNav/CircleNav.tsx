import { useState } from 'react'
import './animations.css'

interface Section {
    id: string
    icon: string
    label: string
    path: string
}

interface CircleNavProps {
    sections: Section[]
    onSectionClick: (section: Section) => void
}

export default function CircleNav({ sections, onSectionClick }: CircleNavProps) {
    const [activeSection, setActiveSection] = useState<string | null>(null)
    const [rotation, setRotation] = useState(0)

    const handleSectionClick = (section: Section) => {
        setActiveSection(section.id)

        // Calculate rotation to bring the clicked section to top (12 o'clock)
        const sectionIndex = sections.findIndex(s => s.id === section.id)
        const targetRotation = -(sectionIndex * 60) // 60 degrees per section

        setRotation(targetRotation)
        onSectionClick(section)
    }

    const radius = 180
    const centerX = 200
    const centerY = 200

    const getPosition = (index: number) => {
        const angle = (index * 60 - 90) * (Math.PI / 180) // Start from top, go clockwise
        return {
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle),
        }
    }

    return (
        <div className="relative w-[400px] h-[400px]">
            {/* Center circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center z-10">
                <span className="text-4xl">🎯</span>
            </div>

            {/* Rotating container */}
            <svg
                className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${rotation}deg)` }}
                viewBox="0 0 400 400"
            >
                {/* Background circle */}
                <circle
                    cx={centerX}
                    cy={centerY}
                    r={radius}
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="2"
                />

                {/* Sections */}
                {sections.map((section, index) => {
                    const { x, y } = getPosition(index)
                    const isActive = activeSection === section.id

                    return (
                        <g key={section.id}>
                            {/* Sector background */}
                            <path
                                d={describeArc(centerX, centerY, radius - 30, index * 60, (index + 1) * 60)}
                                fill={isActive ? '#0ea5e9' : 'white'}
                                stroke="#e5e7eb"
                                strokeWidth="2"
                                className="cursor-pointer transition-all duration-300 hover:fill-sky-100 dark:hover:fill-gray-700"
                                onClick={() => handleSectionClick(section)}
                                style={{
                                    filter: isActive ? 'drop-shadow(0 4px 6px rgba(14, 165, 233, 0.4))' : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
                                }}
                            />

                            {/* Icon and label group */}
                            <g
                                transform={`translate(${x}, ${y})`}
                                className="cursor-pointer"
                                onClick={() => handleSectionClick(section)}
                            >
                                <text
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    className="text-2xl"
                                    style={{ transform: `rotate(${-rotation}deg)` }}
                                >
                                    {section.icon}
                                </text>
                                <text
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    dy="1.5em"
                                    className="text-xs font-medium fill-gray-700 dark:fill-gray-200"
                                    style={{ transform: `rotate(${-rotation}deg)` }}
                                >
                                    {section.label}
                                </text>
                            </g>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}

// Helper function to create arc path
function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
    const start = polarToCartesian(x, y, radius, endAngle)
    const end = polarToCartesian(x, y, radius, startAngle)
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'

    return [
        'M', x, y,
        'L', start.x, start.y,
        'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
        'Z'
    ].join(' ')
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    }
}

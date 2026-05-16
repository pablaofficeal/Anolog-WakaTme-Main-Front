import { useState, useRef, useEffect } from 'react'

export type SortOption = 'time-spent' | 'name' | 'recent'

type Props = {
  selected: SortOption
  onChange: (option: SortOption) => void
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'time-spent', label: 'Time Spent' },
  { value: 'name', label: 'Name' },
  { value: 'recent', label: 'Recently Active' },
]

function ProjectSortDropdown({ selected, onChange }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedLabel =
    SORT_OPTIONS.find((opt) => opt.value === selected)?.label || 'Time Spent'

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [isOpen])

  const handleSelect = (option: SortOption) => {
    onChange(option)
    setIsOpen(false)
  }

  return (
    <div className="project-sort-dropdown" ref={dropdownRef}>
      <button
        className="project-sort-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Sort projects"
      >
        <span>Sort by:</span>
        <span className="project-sort-value">{selectedLabel}</span>
        <svg
          className={`project-sort-icon ${isOpen ? 'is-open' : ''}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="project-sort-menu">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              className={`project-sort-option ${
                selected === option.value ? 'is-selected' : ''
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectSortDropdown

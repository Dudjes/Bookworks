import type { ReactNode } from "react";
import "./optionInput.css";

type OptionProps= {
    id: string | number
    text: string | number
    icon?: ReactNode
    selected?: boolean
    checkable?: boolean
    onClick?: () => void
}

export default function BWOption({
    text,
    icon,
    selected,
    checkable,
    onClick
}: OptionProps) {
    return (
        <button
            type="button"
            className={`option-input ${selected ? 'option-input-selected' : ''}`}
            onClick={onClick}
        >
            {checkable && (
                <input
                    type="checkbox"
                    checked={selected}
                    readOnly
                    tabIndex={-1}
                />
            )}

            {icon && <span className="option-icon">{icon}</span>}

            <span className="option-text">{text}</span>
        </button>
    )
}

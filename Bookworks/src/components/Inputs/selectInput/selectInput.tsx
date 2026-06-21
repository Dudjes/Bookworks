import { useState, type CSSProperties, type ReactNode } from "react"
import { IoChevronDown } from "react-icons/io5";
import BWOption from "./optionInput/optionInput";
import "./selectInput.css"

type Option = {
    id: string,
    label: string,
    value: string | number
}

type SelectProps = {
    options?: Option[];
    label?: ReactNode;
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
    placeholder?: string;
    defaultValue?: string | number;
    id?: string;
    disabled?: boolean;
    multiple?: boolean;
    className?: string;
}

export default function BWSelect({
    options,
    label,
    width,
    height,
    placeholder,
    defaultValue,
    id,
    disabled,
    multiple,
    className
}: SelectProps){
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string | number | undefined>(defaultValue);
    const [selectedValues, setSelectedValues] = useState<Array<string | number>>([]);

    const selectedOption = options?.find((option) => option.value === selectedValue);
    const selectedOptions = options?.filter((option) => selectedValues.includes(option.value));
    const selectText = multiple
        ? selectedOptions?.map((option) => option.label).join(', ')
        : selectedOption?.label;

    function selectOption(optionValue: string | number) {
        if (multiple) {
            setSelectedValues((values) =>
                values.includes(optionValue)
                    ? values.filter((value) => value !== optionValue)
                    : [...values, optionValue]
            );
            return;
        }

        setSelectedValue(optionValue);
        setIsOpen(false);
    }

    return(
        <div className="select-field">
            {label && <p className="input-label">{label}</p>}
            <div
                className="select-control"
                style={{ width }}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsOpen(false);
                    }
                }}
            >
                <button
                    type="button"
                    id={id}
                    disabled={disabled}
                    onMouseDown={(e) => {
                        if (e.button === 0) {
                            setIsOpen((open) => !open);
                        }
                    }}
                    className={`input select-trigger ${className ? className : ''}`}
                    style={{ width, height }}
                >
                    <span className={selectText ? '' : 'select-placeholder'}>
                        {selectText || placeholder}
                    </span>
                </button>

                <IoChevronDown className={`select-icon ${isOpen ? 'select-icon-open' : ''}`} />
                
                {isOpen && !disabled && (
                    <div className="select-options">
                        {options?.map((option: Option) => (
                            <BWOption
                                key={option.id}
                                id={option.id}
                                text={option.label}
                                selected={multiple ? selectedValues.includes(option.value) : selectedValue === option.value}
                                checkable={multiple}
                                onClick={() => selectOption(option.value)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

//todo search balk optie later toevoegen

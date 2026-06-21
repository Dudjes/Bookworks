import './mainTextInput.css';

import type { CSSProperties, ReactNode } from 'react';

type InputType = 'text' | 'password' | 'email' | 'url'

type TextInputProps = {
    children?: ReactNode;
    label?: ReactNode;
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
    type?: InputType;
    disabled?: boolean;
    className?: string;
    value?: string;
    placeholder?: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
    required?: boolean;
    defaultValue?: string;
    id?: string;
    name?: string;
}

export default function BWMainTextInput({
    children,
    label,
    width,
    height,
    type = 'text',
    disabled,
    className = '',
    value,
    placeholder,
    onChange,
    required,
    defaultValue,
    id,
    name,
    ...inputProps
}: TextInputProps){
    const childPlaceholder = typeof children === 'string' ? children : undefined;

    const inputElement = (
        <input 
            type={type}
            className={`input ${className}`.trim()}
            style={{ width, height }}
            disabled={disabled}
            value={value}
            placeholder={placeholder ?? childPlaceholder}
            onChange={onChange}
            required={required}
            defaultValue={defaultValue}
            id={id}
            name={name}
            {...inputProps}
        />
    );

    return (
        <label className="input-field">
            {label && <span className="input-label">{label}</span>}
            {inputElement}
        </label>
    )
}

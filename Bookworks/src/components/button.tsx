type ButtonVariant = 'primary' | 'secondary' | 'destructive'

type ButtonProps = {
    children: React.ReactNode;
    variant?: ButtonVariant;
    width?: React.CSSProperties['width'];
    height?: React.CSSProperties['height'];
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    className?: string;  
}

export default function BWButton({
    children,
    variant = 'primary',
    width,
    height,
    type = 'button',
    disabled = false,
    onClick,
    className = ''
}: ButtonProps){
    return(
        <button 
            type={type} 
            className={`button button-${variant} ${className}`.trim()}
            style={{ width, height }}
            onClick={onClick}
            disabled={disabled}    
        >
            {children}
        </button>
    )
}

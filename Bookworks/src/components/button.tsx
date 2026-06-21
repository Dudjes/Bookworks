import './button.css';

export type MainVariant = 'primary' | 'secondary' | 'destructive'

type ButtonProps = {
    children: React.ReactNode;
    variant?: MainVariant;
    width?: React.CSSProperties['width'];
    height?: React.CSSProperties['height'];
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onClick?: () => void;
    className?: string;  
}

export default function BWButton({
    children,
    variant,
    width,
    height,
    type = 'button',
    disabled,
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

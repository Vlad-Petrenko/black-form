import React from 'react';
import './FormButton.css';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

const FormButton: React.FC<ButtonProps> = ({type = 'button', className = '', children}) => (
    <button type={type} className={`button ${className}`}>
        {children}
    </button>
);

export default FormButton;
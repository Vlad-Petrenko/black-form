import React from 'react';
import './FormInput.css';

type FormInputProps = {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    id?: string;
    type?: string;
    placeholder?: string;
};

const FormInput: React.FC<FormInputProps> = ({
                                                 value,
                                                 onChange,
                                                 label,
                                                 id,
                                                 type = 'text',
                                                 placeholder,
                                             }) => (
    <div className="input">
        {label && <label htmlFor={id}>{label}</label>}
        <input
            id={id}
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
        />
    </div>
);

export default FormInput;
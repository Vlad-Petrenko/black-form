import React from 'react';
import './FormRadio.css';

type FormRadioProps = {
    checked: boolean;
    value: string;
    label: string;
    onChange: (value: string) => void;
};

const FormRadio: React.FC<FormRadioProps> = ({checked, value, label, onChange}) => (
    <label className="radio-label">
        <input
            type="radio"
            className="radio-input"
            value={value}
            checked={checked}
            onChange={() => onChange(value)}
        />
        {label}
    </label>
);

export default FormRadio;
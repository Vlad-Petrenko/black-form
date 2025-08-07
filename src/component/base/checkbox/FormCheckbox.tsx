import React from 'react';
import './FormCheckbox.css';

type FormCheckboxProps = {
    checked?: boolean;
    modelValue?: boolean | (string | number | boolean)[];
    value?: string | number | boolean;
    label?: string;
    onChange?: (value: boolean | (string | number | boolean)[]) => void;
    children?: React.ReactNode;
};

const FormCheckbox: React.FC<FormCheckboxProps> = ({
                                                       checked,
                                                       modelValue,
                                                       value,
                                                       label,
                                                       onChange,
                                                       children,
                                                   }) => {
    const isChecked = React.useMemo(() => {
        if (typeof checked === 'boolean') return checked;
        if (Array.isArray(modelValue)) {
            return value !== undefined && modelValue.includes(value);
        }
        return !!modelValue;
    }, [checked, modelValue, value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!onChange) return;
        if (Array.isArray(modelValue)) {
            let newValue = [...modelValue];
            if (e.target.checked) {
                if (value !== undefined && !newValue.includes(value)) {
                    newValue.push(value);
                }
            } else {
                newValue = newValue.filter((v) => v !== value);
            }
            onChange(newValue);
        } else {
            onChange(e.target.checked);
        }
    };

    return (
        <label className="checkbox-label">
            <input
                type="checkbox"
                checked={isChecked}
                onChange={handleChange}
                value={value as any}
                className="checkbox-input"
            />
            <span className="checkbox-slot">{children ?? label}</span>
        </label>
    );
};

export default FormCheckbox;
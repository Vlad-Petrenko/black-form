import React from 'react';
import './FormFieldset.css';

type FieldsetProps = {
    legend?: string;
    title?: boolean;
    children: React.ReactNode;
};

const FormFieldset: React.FC<FieldsetProps> = ({legend, title, children}) => (
    <fieldset>
        {legend && (
            <legend className={title ? 'title-style' : ''}>{legend}</legend>
        )}
        {children}
    </fieldset>
);

export default FormFieldset;
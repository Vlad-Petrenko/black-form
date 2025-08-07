import React from 'react';
import './FormLoader.css';

type FormLoaderProps = {
    loading: boolean;
};

const FormLoader: React.FC<FormLoaderProps> = ({loading}) => {
    if (!loading) return null;
    return (
        <div className="loader">
            Обробка...
        </div>
    );
};

export default FormLoader;
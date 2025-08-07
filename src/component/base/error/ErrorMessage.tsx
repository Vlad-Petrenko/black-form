import React from 'react';
import './ErrorMessage.css';

type ErrorMessageProps = {
    message: string;
};

const ErrorMessage: React.FC<ErrorMessageProps> = ({message}) => {
    if (!message) return null;
    return <p className="error">{message}</p>;
};

export default ErrorMessage;
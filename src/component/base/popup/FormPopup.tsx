import React from 'react';
import './FormPopup.css';

type Field = { model: string; label: string };
type FormPopupProps = {
    visible: boolean;
    formData: Record<string, any>;
    fields: Field[];
    onClose: () => void;
};

const FormPopup: React.FC<FormPopupProps> = ({
                                                 visible,
                                                 formData,
                                                 fields = [],
                                                 onClose
                                             }) => {
    if (!visible) return null;
    return (
        <>
            <div className="popup-overlay"></div>
            <div className="popup">
                <h2>Submitted User Data</h2>
                <table className="popup-table">
                    <tbody>
                    {fields.map(field => (
                        <tr key={field.model}>
                            <td className="popup-label">{field.label}</td>
                            <td className="popup-value">{String(formData[field.model] ?? '')}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <button className="popup-close" onClick={onClose}>Close</button>
            </div>
        </>
    );
};

export default FormPopup;
import React, {useState} from 'react';

import {userFields, operationCheckboxes, homepageRadios} from '../data/formFields';
import FormButton from './base/button/FormButton.tsx';
import FormFormFieldset from './base/fildset/FormFildset.tsx';
import FormCheckbox from './base/checkbox/FormCheckbox.tsx';
import FormInput from './base/input/FormInput.tsx';
import FormLoader from './base/loader/FormLoader.tsx';
import FormRadio from './base/radio/FormRadio.tsx';
import FormPopup from './base/popup/FormPopup.tsx';
import ErrorMessage from "./base/error/ErrorMessage.tsx";


const UserForm: React.FC = () => {
    const [formData, setFormData] = useState<any>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [popupVisible, setPopupVisible] = useState(false);

    const handleInputChange = (name: string, value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            homepage: value,
        }));
    };

    const requiredFields = ['firstName', 'lastName', 'username', 'password', 'homepage'];

    const validateForm = () => {
        for (const field of requiredFields) {
            if (!formData[field] || (typeof formData[field] === 'string' && formData[field].trim() === '')) {
                setErrorMessage(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}.`);
                return false;
            }
        }
        setErrorMessage('');
        return true;
    };

    const submitForm = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsSubmitting(true);
        try {
            await new Promise(res => setTimeout(res, 1500));
            setPopupVisible(true);
            setErrorMessage('');
        } catch {
            setErrorMessage('Submit failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <form onSubmit={submitForm}>
                <FormFormFieldset legend="User Settings" title>
                    {userFields.map(field => (
                        <FormInput
                            key={field.model}
                            id={field.id}
                            type={field.type || 'text'}
                            value={formData[field.model] || ''}
                            onChange={val => handleInputChange(field.model, val)}
                            label={field.label}
                        />
                    ))}
                    <FormFormFieldset legend="Operation" title>
                        {operationCheckboxes.map(checkbox => (
                            <FormCheckbox
                                key={checkbox.value}
                                modelValue={formData.operations || []}
                                value={checkbox.value}
                                onChange={val => setFormData((prev: any) => ({...prev, operations: val}))}
                                label={checkbox.label}
                            />
                        ))}
                    </FormFormFieldset>
                    <FormFormFieldset legend="Home page">
                        {homepageRadios.map(radio => (
                            <FormRadio
                                key={radio.value}
                                checked={formData.homepage === radio.value}
                                value={radio.value}
                                label={radio.label}
                                onChange={handleRadioChange}
                            />
                        ))}
                    </FormFormFieldset>
                    <FormCheckbox
                        modelValue={formData.secondShiftWorker || false}
                        onChange={val => setFormData((prev: any) => ({...prev, secondShiftWorker: val}))}
                        label="Second shift worker"
                    />
                    <FormButton type="submit" disabled={isSubmitting}>Submit</FormButton>
                    <ErrorMessage message={errorMessage}/>
                </FormFormFieldset>
            </form>

            <FormPopup
                visible={popupVisible}
                formData={formData}
                fields={userFields}
                onClose={() => setPopupVisible(false)}
            />
            <FormLoader loading={isSubmitting}/>
        </>
    );
};

export default UserForm;
import React, { useState,useEffect } from 'react';
import CommonFormGoogle from './CommonFormGoogle';
import { View } from 'react-native';
import Spinner from '../../component/Spinner/Spinner';
import OtpPopup from '../OTP/OtpPopup';
import { submitFormGoogle } from './submitFormGoogle';
import useForm from './useForm';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';

const UserForm = ({googleUser}) => {
    const navigation = useNavigation();

    const initialFormData = {
        name: '',
        mobileNumber: '', 
        dob: '',
        gender: '',
        address: '',
        city: '',
        google_id:"",
        email:""

    };
    const requiredFields = ['name', 'mobileNumber', 'dob', 'gender', 'address', 'city'];

    const { formData, handleInputChange, formErrors, validateForm } = useForm(initialFormData, requiredFields);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalVisible, setModalVisible] = useState(false);
    const [fromRes, setFormRes] = useState('');
useEffect(() => {
    if (googleUser) {
      // You can also pre-fill fields here
       handleInputChange("name", googleUser.name || "");
       handleInputChange("google_id", googleUser.id || "");
              handleInputChange("email", googleUser.email || "");

    }
  }, [googleUser]);
    const onSaveHandler = async () => {
        if (validateForm()) {
            console.log(" form validation vall ");
            const requestData = {
                ...formData,
                type: 'user',
                contact: formData.mobileNumber,
                dob:moment(new Date(formData.dob)).format("YYYY-MM-DD")
            };
            console.log("req ","da "+JSON.stringify(requestData));
            await submitFormGoogle(requestData, setIsLoading, setModalVisible, setFormRes,navigation);
        }
    };

    return (
        <View>
            <Spinner visible={isLoading} textContent="Registration in-progress..." />
            <CommonFormGoogle
                formData={formData}
                handleInputChange={handleInputChange}
                isAgent={false}
                onSaveHandler={onSaveHandler}
                formErrors={formErrors}
            />
            {/*
            {isModalVisible && (
                <OtpPopup
                data={fromRes}
                isVisible={isModalVisible}
                onClose={() => setModalVisible(false)} />
            )}
             */}
        </View>
    );
};

export default UserForm;


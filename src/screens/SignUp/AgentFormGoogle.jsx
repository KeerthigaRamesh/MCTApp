import React, { useState,useEffect } from "react";
import CommonFormGoogle from "./CommonFormGoogle";
import OtpPopup from "../OTP/OtpPopup";
import Spinner from "../../component/Spinner/Spinner";
import useForm from "./useForm";
import { submitFormGoogle } from "./submitFormGoogle";
import { View } from "react-native";
import moment from "moment";
import { useNavigation } from '@react-navigation/native';


const AgentForm = ({ googleUser }) => {
      const navigation = useNavigation();
  
  const initialFormData = {
    name: "",
    mobileNumber: "", 
    dob: null,
    gender: "",
    address: "",
    city: "",
    companyName: "",
    registrationDetails: "",
    attachedDocuments: "",
    document: "",
    agentType: "",
    google_id:"",
    email:""
  };
  const baseRequiredFields  = [
    "name",
    "mobileNumber", 
    "dob",
    "gender",
    "address",
    "city",
    "agentType"
     ];
   const [requiredFields, setRequiredFields] = useState(baseRequiredFields);


  const { formData, handleInputChange, formErrors, validateForm } = useForm(
    initialFormData,
    requiredFields
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [fromRes, setFormRes] = useState("");

 useEffect(() => {
    if (googleUser) {
       // You can also pre-fill fields here
       handleInputChange("name", googleUser.name || "");
       handleInputChange("google_id", googleUser.id || "");
       handleInputChange("email", googleUser.email || "");

    }
  }, [googleUser]);


  useEffect(() => {
    if (formData.agentType === "finance") {
      setRequiredFields([
        ...baseRequiredFields,
        "companyName",
        "registrationDetails"
      ]);
    } else {
      setRequiredFields(baseRequiredFields);
    }
  }, [formData.agentType]);

  const onSaveHandler = async () => {
    if (validateForm()) {
      const requestData = {
        ...formData,
        type: "agent",
        contact: formData.mobileNumber,
        company_name: formData.companyName,
        registration_details: formData.registrationDetails,
                agent_type: formData.agentType,  
        dob:moment(new Date(formData.dob)).format("YYYY-MM-DD")
      };
      await submitFormGoogle(requestData, setIsLoading, setModalVisible, setFormRes,navigation);
    }
  };

  return (
    <View>
      <Spinner visible={isLoading} textContent="Registration in-progress..." />
      <CommonFormGoogle
        formData={formData}
        handleInputChange={handleInputChange}
        isAgent={true}
        onSaveHandler={onSaveHandler}
        formErrors={formErrors}
      />
  {/*  {isModalVisible && (
        <OtpPopup
          data={fromRes}
          isVisible={isModalVisible}
          onClose={() => setModalVisible(false)}
        />
      )}
      */}  
    </View>
  );
};

export default AgentForm;

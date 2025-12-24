import { Alert } from 'react-native';
import { postData } from '../../api/ApiService';
import handleError from '../../component/ErrorHandler/ErrorHandler';
 

export const submitForm = async (formData, setIsLoading, setModalVisible, setFormRes,navigation) => {
 
   setIsLoading(true);
   console.log("registerformdata","as "+JSON.stringify(formData));
  try {
    let response = await postData('/registration', formData);
    console.log("Full response:", JSON.stringify(response, null, 2));

     if (response.status === 'success') {
      Alert.alert(
        'Success',
       response.message,
        [{ text: 'OK', onPress: () => {
            setFormRes(response);
            setModalVisible(true);
                navigation.navigate('Login');

        }}],
        { cancelable: false }
      );
    }else{
      console.log("error ","as "+response.status+" error "+response.error);
    }
  } catch (error) {
    if (error?.response?.data?.status === 'error') {
      Alert.alert('Registration Error', error?.response?.data?.error || 'An error occurred.');
    } else {
      await handleError(error, false);
    }
  } finally {
    setIsLoading(false);
  }
};

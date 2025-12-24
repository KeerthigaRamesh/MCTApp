import React, { useState ,useEffect} from 'react'
import CustomHeader from '../../component/Header/CustomHeader';
import Container from '../../component/Container/Container';
import CustomHeading from '../../component/Heading/CustomHeading';
import CustomRadioButton from '../../component/RadioButton/CustomRadioButton';
import { View } from 'react-native';
import AgentForm from './AgentForm';
import UserForm from './UserForm';
import AgentFormGoogle from './AgentFormGoogle';
import UserFormGoogle from  './UserFormGoogle';
import { useRoute } from '@react-navigation/native';
import {  Text} from 'react-native';


function SignUp() {
    const [selectedOption, setSelectedOption] = useState('agent');
    const route = useRoute();
  const googleUser = route.params?.googleUser;
    useEffect(() => {
    if (googleUser) {
      console.log("Google user details on SignUp page:", googleUser);
    }
  }, [googleUser]);
    return (
        <View className="flex-1 bg-white">
            <CustomHeader name={"Sign Up"} />
            <CustomHeading title="Create an Account" />
             {googleUser && (
                <Text className="text-blue-600 text-start text-[10px]  ml-6">
                    Google Authentication success
                </Text>
            )}

            <Container paddingBottom={20}>
           
                <View className="flex-row justify-between px-5 mb-2">
                    <View className="flex-1 mr-2">
                        <CustomRadioButton
                            label="Agent"
                            selected={selectedOption === 'agent'}
                            onPress={() => setSelectedOption('agent')}
                        />
                    </View>
                    <View className="flex-1 ml-2">
                        <CustomRadioButton
                            label="User"
                            selected={selectedOption === 'user'}
                            onPress={() => setSelectedOption('user')}
                        />
                    </View>
                </View>
                <View className="px-2">
                    {selectedOption === 'agent' ? (
                    googleUser?.id ? (
                        <AgentFormGoogle googleUser={googleUser} />
                    ) : (
                        <AgentForm googleUser={googleUser} />
                    )
                    ) : (
                    googleUser?.id ? (
                        <UserFormGoogle googleUser={googleUser} />
                    ) : (
                        <UserForm googleUser={googleUser} />
                    )
                    )}               
                    
                 </View>
               
            </Container>
        </View>
    )
}


export default SignUp;
import { useNavigation } from "@react-navigation/native";
import { View, Text, TouchableOpacity,Modal  } from "react-native";
import { useState, useEffect} from "react";
import { GoogleSignin , GoogleSigninButton,isErrorWithCode,isSuccessResponse,statusCodes} from '@react-native-google-signin/google-signin';

import Icon from 'react-native-vector-icons/FontAwesome';

function FooterLinks() {
    const navigation = useNavigation(); 
  const [showOptions, setShowOptions] = useState(false);
 useEffect(()=>{ 
    GoogleSignin.configure({
       iosClientId:"586965126967-8jko8pch9m5rpqes0rsfcna314oa8krm.apps.googleusercontent.com",
        webClientId:"586965126967-frjan9ckc4d3ukpfbvj36jueep5634oe.apps.googleusercontent.com",
      profileImageSize:150,
    })

    signOut();

  });
  const signOut = async() => {
    try{
          await GoogleSignin.signOut();
    }catch(error){

    }
  }
    const handleGoogleSignIn  = async() =>{
    try{
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if(isSuccessResponse(response)){
        console.log("response success ");
          const {idToken,user}= response.data;
          const {name ,email,photo,id}= user;
            navigation.navigate("SignUp", {
                googleUser: {
                id,
                name,
                email,
                photo,
                idToken,
                },
            });
      }else{
        console.log("response failed ");
      }
    }catch(error)
    {
      if(isErrorWithCode(error)){
        switch(error.code){
          case statusCodes.IN_PROGRESS:
            console.log("Google signin inprogree ");
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            console.log("Play Service Not Available  ");
            break;
          default:
            console.log("default errro cod "+error.code);
            break;

        }
      }
    }
  }
    return (
        <View className="px-4">
            <View className="flex-row justify-center mt-8">
                <Text className="text-custom-heading text-base font-normal">Don’t have an account?</Text>
                <TouchableOpacity onPress={() => setShowOptions(true)}>
                    <Text className="text-custom-red text-base font-normal ml-2 underline">Sign Up</Text>
                </TouchableOpacity>
            </View>

          <Modal visible={showOptions} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-2xl p-6">
            <Text className="text-lg font-semibold mb-4 text-center text-black">
              Sign up with
            </Text>

            <TouchableOpacity
      className="py-3 bg-red-500 rounded-xl flex-row items-center justify-center mb-3"
              onPress={() => {
                setShowOptions(false);
                navigation.navigate("SignUp");
              }}
            >
              <Icon name="phone" size={18} color="#fff" style={{ marginRight: 8 }} />

              <Text className=" text-white text-xs font-medium">Signup With Mobile Number</Text>
            </TouchableOpacity>

            <TouchableOpacity
                className="py-3 bg-blue-500 rounded-xl flex-row items-center justify-center"
              onPress={() => {
                setShowOptions(false);
                handleGoogleSignIn();
              }}
            >
              <Icon name="google" size={18} color="#fff" style={{ marginRight: 8 }} />

              <Text className="text-white text-xs font-medium">Signup with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="py-3 mt-2"
              onPress={() => setShowOptions(false)}
            >
              <Text className="text-center text-red-500 text-base">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>



        </View>
    );
}

export default FooterLinks;

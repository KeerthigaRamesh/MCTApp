import { View, Text, TouchableOpacity, Alert } from "react-native";
import CheckBox from '@react-native-community/checkbox';
import { useContext, useState,useEffect } from "react";
import TextInputBox from "../../component/TextInputBox/TextInputBox";
import PasswordInputBox from "../../component/PasswordInputBox/PasswordInputBox";
import CustomButton from "../../component/Button/CustomButton";
import PhoneIcon from "../../assets/svg-component/PhoneIcon";
import PasswordLockIcon from "../../assets/svg-component/PasswordLockIcon";
import LoginButtonArrowIcon from "../../assets/svg-component/LoginButtonArrowIcon";
import { useNavigation } from "@react-navigation/native";
import { postData } from "../../api/ApiService";
import Spinner from "../../component/Spinner/Spinner";
import { AuthContext } from "../../component/AuthContext/AuthContext";
import ForgotPasswordModal from "./ForgotPasswordModal";
import { GoogleSignin , GoogleSigninButton,isErrorWithCode,isSuccessResponse,statusCodes} from '@react-native-google-signin/google-signin';
import SocialLogin from "./SocialLogin";
import LoginDivider from "./LoginDivider";
import GoogleIcon from "../../assets/svg-component/GoogleIcon";


function SignInForm() {
  const [isChecked, setChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigation = useNavigation();
    const [googleUser, setGoogleUser] = useState(null);
  const { setUserInfo } = useContext(AuthContext);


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
    useEffect(() => {
              if (googleUser?.id) {
            loginHandler(true, { id: googleUser.id,email:googleUser.email });
              }
            }, [googleUser]);
      const handleGoogleSignIn  = async() =>{
      try{
        await GoogleSignin.hasPlayServices();
        const response = await GoogleSignin.signIn();
        if(isSuccessResponse(response)){
          console.log("response success ");
            const {idToken,user}= response.data;
            const {name ,email,photo,id}= user;
            console.log("google login respose "," user "+JSON.stringify(user));
             setGoogleUser({ id, name, email, photo, idToken });
             
 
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



  const validateInputs = () => {
    let isValid = true;
    setUsernameError("");
    setPasswordError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const mobileRegex = /^\d{10}$/;

    if (!username) {
      setUsernameError("Username is required");
      isValid = false;
    } else if (!emailRegex.test(username) && !mobileRegex.test(username)) {
      setUsernameError("Username must be a valid email or mobile number");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    }

    return isValid;
  };


  const loginHandler = async (isGoogleLogin = false,googleData = null) => {
  
    if (!isGoogleLogin) {

    if (!validateInputs()) {
      return;
    }
  }

    try {
      setIsLoading(true);
    let payload,url='';
     if (isGoogleLogin && googleData?.id) {
      payload = { google_id: googleData.id,username: googleData.email};
      url ='/google-login';
    } else {
      payload = { username, password };
      url='/login';
      payload.google_id = googleUser?.id || "";
    }

    console.log("login using mob ", " as " + JSON.stringify(payload)+" urk as "+url); 
      console.log("login using mob "," as "+JSON.stringify(payload));
      const response = await postData(url, payload);
      if (response && response.status === 'success') {
        await setUserInfo(response);
        navigation.navigate('Home');
      } else {
        Alert.alert("Login failed", response?.message || "Unknown error");
      }
    } catch (error) {
      if (error?.response?.data?.status === "error") {
        Alert.alert(
          "Error",
          error?.response?.data?.error || "An error occurred."
        );
      } else {
        await handleError(error, false);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View className="px-3">

      <Spinner visible={isLoading} textContent="Logging in..." />

      <View className="mb-3">
        <TextInputBox
          icon={<PhoneIcon />}
          required={true}
          placeholder="Mobile Number"
          value={username}
          onChangeText={setUsername}
          errorMessage={usernameError}
          editable={true}
        />

      </View>
      <View>
        <PasswordInputBox
          onChangeText={setPassword}
          value={password}
          lockIcon={<PasswordLockIcon />}
          errorMessage={passwordError}
        />
      </View>

      <View className="flex-row justify-between my-4 items-center">
        <View className="flex-row items-center">
          <CheckBox
            value={isChecked}
            onValueChange={setChecked}
            //tintColors={{ true: '#285FE7', false: 'gray' }}
            tintColors={{ true: '#285FE7', false: 'rgb(209 213 219)' }}
          />
          <TouchableOpacity onPress={() => setChecked(!isChecked)}>
            <Text className="text-custom-rememberme text-base ml-1">Remember me</Text>
          </TouchableOpacity>
        </View>
        <ForgotPasswordModal />
      </View>

        <View className="w-1/2 mx-auto">
          <CustomButton
            icon={<LoginButtonArrowIcon />}
            title="LOGIN"
            onPress={()=> {   
              setGoogleUser(null);   // clear googleUser on normal login
              loginHandler();}} />
        </View>
        <View>
              <LoginDivider />
              <View className="flex-row justify-center space-x-4">
              <TouchableOpacity
                className="px-6 py-2 rounded-[10px] border border-gray-300 flex-row items-center space-x-2"
                onPress={handleGoogleSignIn}  // Use the passed onPress prop here
              >
                <GoogleIcon />
                <Text className="text-custom-black text-base">Google</Text>
              </TouchableOpacity>
      </View>
      </View>
    </View>
  );
}

export default SignInForm;

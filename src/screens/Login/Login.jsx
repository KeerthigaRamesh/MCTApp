import { Platform, View } from "react-native";
import CustomHeader from "../../component/Header/CustomHeader";
import Container from "../../component/Container/Container";
import SignInForm from "./SignInForm";
import FooterLinks from "./FooterLinks";
import BiometricAuthentication from "./BiometricAuthentication";
import CustomHeading from "../../component/Heading/CustomHeading";
import AndroidBiometricAuth from "./AndroidBiometricAuth";

const isAndroid = Platform.OS === 'android';
const isIOS = Platform.OS === 'ios';

function Login() {
  console.log("Pnavigation","login page called");
  return (
    <View className="flex-1 bg-white">
      <CustomHeader name={"Login"} />
      <CustomHeading title="Login to your Account" />
      <Container paddingBottom={20}>
        <SignInForm />
    
        {isAndroid && <AndroidBiometricAuth/>}
        {isIOS &&  <BiometricAuthentication />}
        <FooterLinks />
      </Container>
    </View>
  );
}

export default Login;

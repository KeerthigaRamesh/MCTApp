//import { SafeAreaProvider } from "react-native-safe-area-context";
//import Navigations from "./screens/navigations/Navigations";//
//import { AuthProvider } from "./component/AuthContext/AuthContext";
import { Text } from "react-native";

function App() {
    console.log("Pnavigation","App called");
    return (
       /* <SafeAreaProvider>
            <AuthProvider>
                <Navigations />
            </AuthProvider>
        </SafeAreaProvider> */ 
        <Text>
            Helllo
        </Text>
    );
}

export default App;

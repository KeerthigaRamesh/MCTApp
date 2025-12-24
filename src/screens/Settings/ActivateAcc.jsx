import React, { useState,useContext,useEffect } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import Spinner from '../../component/Spinner/Spinner';
 import { getValue, removeValue } from "../../component/AsyncStorage/AsyncStorage";
import { AuthContext } from "../../component/AuthContext/AuthContext";
import handleError from "../../component/ErrorHandler/ErrorHandler";
import AsyncStorage from '@react-native-async-storage/async-storage';
 import { useNavigation } from '@react-navigation/native';
import { getData, postData } from "../../api/ApiService";

const AccountStatusScreen = () => {
      const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
      const { logout } = useContext(AuthContext);
  const [isDeactivated, setIsDeactivated] = useState(false);
  const [daysLeft, setDaysLeft] = useState(30); // Assume 30 initially
  const [userDetails, setUserDetails] = useState("");

  useEffect(() => { 
    getUserDetails();
   }, []);


   const getUserDetails = async () => {
    const user = await getValue('userInfo');
    //console.log(" getting user details ","as "+JSON.stringify(user));
    setUserDetails(user);
    console.log(" user detial "+JSON.stringify(user));
      
  }
  const fetchPendingDetails = async (type) => {
    console.log("userid ","as "+userDetails.user_id+" type "+type);
        setLoading(true);
        try {
            const response = await postData('active-deactive', {
                user_id: userDetails.user_id,
                action: type
            });
            if (response?.status === 'success') {
                Alert.alert('Sucess', "Deactivation requested successfully...");
                 logout()
            } else {
                
            }
        } catch (error) {
            const errorMessage = error?.response?.data?.error || 'An error occurred.';
            if (error?.response?.data?.status === 'error') {
                Alert.alert('Error', errorMessage);
            } else {
                await handleError(error, false);
            }
        } finally {
            setLoading(false);
        }
    };
  const handleDeactivate = () => {
    Alert.alert(
      "Deactivate Account",
      "Are you sure you want to deactivate your account? It will be permanently deleted after 30 days unless reactivated.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Deactivate",
          style: "destructive",
          onPress: () => {
            fetchPendingDetails('deactivate');
          },
        },
      ]
    );
  };

  const handleActivate = () => {
    if (daysLeft > 0) {
      Alert.alert("Success", "Your account has been re-activated!");
      fetchPendingDetails('activate');
    } else {
      Alert.alert(
        "Activation Failed",
        "You can only re-activate your account within 30 days."
      );
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 15 }}>
        Account {isDeactivated ? "Deactivated" : "Active"}
      </Text>
      {loading && (
                    <Spinner visible={loading} textContent="Loading..." />
                )  }
      {isDeactivated ? (
        <Text style={{ fontSize: 12, marginBottom: 10, color: "red" }}>
          Your account is deactivated.  
          You can re-activate within {daysLeft} days.  
          After 30 days, your account will be permanently deleted.
        </Text>
      ) : (
        <Text style={{ fontSize: 12, marginBottom: 10, color: "green" }}>
          Your account is active.  
          If you deactivate, it will remain in deactivated state for 30 days.  
          You can re-activate within that period.
        </Text>
      )}

      {isDeactivated ? (
        <TouchableOpacity
          style={{
            backgroundColor: "green",
            padding: 15,
            borderRadius: 10,
            marginTop: 20,
          }}
          onPress={handleActivate}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 12 }}>
            Activate Account
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            backgroundColor: "red",
            padding: 15,
            borderRadius: 10,
            marginTop: 20,
          }}
          onPress={handleDeactivate}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 12 }}>
            Deactivate Account
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default AccountStatusScreen;

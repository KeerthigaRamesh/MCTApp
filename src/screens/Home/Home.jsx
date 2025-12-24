import React, { useState, useEffect, useCallback, useContext } from "react";
import { View, Text, Alert, BackHandler,TouchableOpacity } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import InAppUpdates from 'sp-react-native-in-app-updates';
import CustomHeader from "../../component/Header/CustomHeader";
import CustomHeading from "../../component/Heading/CustomHeading";
import Container from "../../component/Container/Container";
import CustomFooter from "../../component/Footer/CustomFooter";
import Spinner from "../../component/Spinner/Spinner";
import GridList from "./GridList";

import LiveChitIcon from "../../assets/svg-component/LiveChitIcon";
import UpcomingChitIcon from "../../assets/svg-component/UpcomingChitIcon";
import PendingChitIcon from "../../assets/svg-component/PendingChitIcon";
import TransactionChitIcon from "../../assets/svg-component/TransactionChitIcon";
import ProfitLossIcon from "../../assets/svg-component/ProfitLossIcon";
import MembersChitIcon from "../../assets/svg-component/MembersChitIcon";
import MyChitIcon from "../../assets/svg-component/MyChitIcon";
import MyAuctionIcon from "../../assets/svg-component/MyAuctionIcon";

import { getData } from "../../api/ApiService";
import { getValue, removeValue } from "../../component/AsyncStorage/AsyncStorage";
import { AuthContext } from "../../component/AuthContext/AuthContext";
import handleError from "../../component/ErrorHandler/ErrorHandler";
import { capitalizeFirstLetter } from "../../utils";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PermissionsAndroid, Platform,NativeModules } from 'react-native';
import TermsModal from "./TermsModal";

//import Pusher from 'pusher-js/react-native';
// import echo from "../../websocket";

const Home = () => {
  console.log("Pnavigation","Home page called");
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [agentItem, setAgentItem] = useState([]);
  const [myChitItem, setMyChitItem] = useState([]);
  const [userDetails, setUserDetails] = useState("");
  const { setUserInfo, isLoggedIn } = useContext(AuthContext);
  const inAppUpdates = new InAppUpdates(false); // false = not using debug logs
  const getUserDetails = async () => {
    const user = await getValue('userInfo');
    //console.log(" getting user details ","as "+JSON.stringify(user));
    setUserDetails(user);
    console.log(" user detial "+JSON.stringify(user));
      if (user?.cus_id) {
      initService(user);
    }
  }
   const [showTerms, setShowTerms] = useState(false);


  useEffect(() => { 
    getUserDetails();
    requestPermissions();
  }, [isLoggedIn]);

useEffect(() => {
  const checkUpdate = async () => {
    const result = await inAppUpdates.checkNeedsUpdate();
    if (result.shouldUpdate) {
      inAppUpdates.startUpdate({
        updateType: Platform.OS === 'android' ? 'flexible' : 'immediate',
      });
    }
  };

  checkUpdate();
}, []);
    useEffect(() => {
    const checkTerms = async () => {
      const accepted = await AsyncStorage.getItem("acceptedTerms");
       if (!accepted) {
        setShowTerms(true);
      }
    };
    checkTerms();
  }, []);

  const handleAccept = async () => {
    await AsyncStorage.setItem("acceptedTerms", "true");
    setShowTerms(false);
  };

 const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
         await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
        
      } catch (err) {
        console.warn("Permission error:", err);
      }
    } else {
      try {
        const result = await Geolocation.requestAuthorization('whenInUse');
        console.log("iOS location permission:", result);
      } catch (err) {
        console.warn("iOS permission error:", err);
      }
    }
  };
  const initService = async (user) => {
    if (Platform.OS === 'android') {
      //JSON.stringify(user)
      const minimalUser = {
            user_id: user.user_id,
            cus_id: user.cus_id,
      };
          const cusId = user?.cus_id?.toString(); // Ensure it's a string

          console.log("Passing user to native: ", encodeURIComponent(JSON.stringify(minimalUser))+" user main details "
        +JSON.stringify(minimalUser));

        NativeModules.ForegroundService.startService(cusId);

    }
};
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        Alert.alert("Hold on!", "Are you sure you want to logout the app?", [
          { text: "Cancel", onPress: () => null, style: "cancel" },
          {
            text: "YES",
            onPress: async () => {
              await removeValue("userInfo");
              setUserInfo(null);
            },
          },
        ]);
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );

      return () => backHandler.remove();
    }, [setUserInfo])
  );

  const navigationMap = {
    1: "LiveChit",
    2: "UpcomingAuction",
    3: "PendingList",
    4: "TransactionList",
    5: "MembersList",
    6: "PorfitLoss",
  };

  const myChitNavigations = {
    1: "MyChitList",
    2: "MyTransaction",
    3: "MyAuction",
  };

  const handleNavigation = (id, map) => {
    const screenName = map[id];
    if (screenName) {
      navigation.navigate(screenName);
    } else {
      console.warn("Unknown navigation option");
    }
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await getData("/dashboard-list");
      if (response?.status === "success") {
        if (response.agent_data?.length) {
          await AsyncStorage.setItem('agent_id',"1");

          const agentItems = response.agent_data.map((list, index) => ({
            id: String(index + 1),
            title: ["Live Chits", "Upcoming Auctions", "Pendings", "Transactions", "Members", "Profit/Loss Summary"][index],
            notification: list.count || 0,
            icon: [
              <LiveChitIcon />,
              <UpcomingChitIcon />,
              <PendingChitIcon />,
              <TransactionChitIcon />,
              <MembersChitIcon />,
              <ProfitLossIcon />,
            ][index],
          }));
          setAgentItem(agentItems);
        }

        if (response.user_data?.length) {
          const userItems = response.user_data.map((list, index) => ({
            id: String(index + 1),
            title: ["Chits", "Transactions", "Auctions"][index],
            notification: list.count || 0,
            icon: [
              <MyChitIcon />,
              <TransactionChitIcon />,
              <MyAuctionIcon />,
            ][index],
          }));
          setMyChitItem(userItems);
        }
      }
    } catch (error) {
      if (error?.response?.data?.status === "error") {
        Alert.alert("Error", error?.response?.data?.error || "An error occurred.");
      } else {
        await handleError(error, false);
      }
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getUserDetails();
      fetchDashboardData(); 
    }, [])
  );

  return (
    <View className="flex-1 bg-white">
      <CustomHeader name="Home" isNotification={true} />
      <CustomHeading title={`Hi, ${capitalizeFirstLetter(userDetails?.name)}`} subTitle="Nice to have you back!" />
      <Container paddingBottom={80}>
        <Spinner visible={loading} textContent="Loading..." />
        <View className="px-4">
          <GridList
            items={agentItem}
            handleNavigation={(id) => handleNavigation(id, navigationMap)}
          />
          {myChitItem.length > 0 && (
            <View>
              <Text className="text-custom-black font-medium text-base py-5">
                My Invested Chits
              </Text>
              <GridList
                items={myChitItem}
                handleNavigation={(id) => handleNavigation(id, myChitNavigations)}
              />
            </View>
          )}
        </View>
      </Container>
      <CustomFooter />
       

      <TermsModal visible={showTerms}
        onAccept={() => {
          handleAccept();
          setShowTerms(false);
        }}  />
    </View>
  );
};

export default Home;


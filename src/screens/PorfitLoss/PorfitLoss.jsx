import React, {useContext, useEffect, useState } from 'react'
import { Alert, PermissionsAndroid, Platform, Text, TouchableOpacity, View } from 'react-native';
import CustomHeader from '../../component/Header/CustomHeader';
import dayjs from 'dayjs';
import CalenderIcon from '../../assets/svg-component/CalenderIcon';
import CalenderModal from '../../component/CalenderModal/CalenderModal';
import Spinner from '../../component/Spinner/Spinner';
import Container from '../../component/Container/Container';
import CustomFooter from '../../component/Footer/CustomFooter';
import { postData } from '../../api/ApiService';
import handleError from '../../component/ErrorHandler/ErrorHandler';
import moment from 'moment';
import TailInfo from './TailInfo';
import PieChartInfo from './PieChartInfo';
import BarChartInfo from './BarChartInfo';
import RNFS from 'react-native-fs';
 import AsyncStorage from "@react-native-async-storage/async-storage";
import { getValue } from "../../component/AsyncStorage/AsyncStorage";
import { AuthContext } from "../../component/AuthContext/AuthContext";
//import PushNotification from 'react-native-push-notification';

function PorfitLoss() {
    console.log("getvalue"," get "+JSON.stringify(getValue));
    const [loading, setLoading] = useState(false);
    const [isDownloadLoading, setIsDownloadLoading] = useState(false);
    const [selected, setSelected] = useState(1);
    const [summaryData, setSummaryData] = useState("");
    const today = dayjs();
    const oneMonthsAgo = today.subtract(1, 'month');
    const [userInfoData, setUserInfoData] = useState(null);
    const { setUserInfo } = useContext(AuthContext);
    const [dateRange, setDateRange] = useState({
        startDate: oneMonthsAgo,
        endDate: today
    });
    const [openCal, setOpenCal] = useState(false);

    const options = [
        { id: 1, label: "All", type: "all" },
        { id: 2, label: "Live", type: "live" },
        { id: 3, label: "Closed", type: "closed" }
    ];
 
      

    const getSummaryDataFetch = async () => {

        let getOptions = options.find(item => item.id == selected);
         setLoading(true);
        try {
            let req = {
                type: getOptions.type,
                from: moment(new Date(dateRange.startDate)).format("YYYY-MM-DD"),
                to: moment(new Date(dateRange.endDate)).format("YYYY-MM-DD")
            };
            console.log("profit"," request "+JSON.stringify(req));
            const response = await postData('/profit-loss-summary', req);

            if (response && response.status === 'success') {
                console.log("profit"," res "+JSON.stringify(response));
                setSummaryData(response);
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
            setLoading(false);
        }
    };

 useEffect(() => {
        getSummaryDataFetch()
    }, [selected]) 
    
    const onPressDownloadHandler = async () => {
        console.log("====== onPressDownloadHandler");
        setIsDownloadLoading(true);
        try {
            let req = {
                type: options.find(item => item.id == selected).type,
                from: moment(new Date(dateRange.startDate)).format("YYYY-MM-DD"),
                to: moment(new Date(dateRange.endDate)).format("YYYY-MM-DD")
            };
            const response = await postData('/summary-chit-report', req);
            console.log("====== response", response);
            if (response && response.status === 'success') {

                const base64PDF = response?.pdf_url;
                const cleanedString = base64PDF.replace("data:application/pdf;base64,", "");

               
                saveAndLoadPDF(cleanedString);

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
            setIsDownloadLoading(false);
        }

    }



    const requestWritePermission = async () => {
        if (Platform.OS === 'android' && Platform.Version < 33) {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                {
                    title: 'Storage Permission',
                    message: 'App needs access to your storage to save PDF files.',
                    buttonNeutral: 'Ask Me Later',
                    buttonNegative: 'Cancel',
                    buttonPositive: 'OK',
                },
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    const saveAndLoadPDF = async (base64PDF) => {
        try {
            const hasPermission = await requestWritePermission();
            if (!hasPermission) {
                Alert.alert('Permission denied');
                return;
            }
            const downloadDest = `${RNFS.DownloadDirectoryPath}/profilt-loss-report.pdf`;
            await RNFS.writeFile(downloadDest, base64PDF, 'base64');
           
            Alert.alert(
                "Success",
                "Report downloaded successfully."
            );
        } catch (err) {
            Alert.alert('Error', 'Failed to save PDF');
            console.error("=====> eeee", err);
            PushNotification.localNotification({
                title: 'Download Failed',
                message: 'There was an error while saving the file.',
                priority: 'high',
              });
        }
    };
    return (
        <View className="flex-1 bg-white">
            <CustomHeader name="Profit / Loss Summary" isBackIcon={true} />
            <View className="flex-row justify-around mt-4 bg-white p-2 rounded-full shadow">

                <View className="flex-row flex-[0.9] justify-around">
                    {options.map((option) => (
                        <TouchableOpacity
                            key={option.id}
                            className={`flex-1 items-center justify-center py-2 mx-1 rounded-full ${selected === option.id ? 'bg-custom-hyperlink' : 'bg-custom-lightblue'
                                }`}
                            onPress={() => setSelected(option.id)}
                        >
                            <Text
                                className={`text-xs font-semibold ${selected === option.id ? 'text-white' : 'text-black'
                                    }`}
                            >
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>


                <View className="flex-[0.1] items-center justify-center">
                    <TouchableOpacity
                        className="flex-1 items-center justify-center"
                        onPress={() => setOpenCal(true)}
                    >
                        <CalenderIcon />
                    </TouchableOpacity>
                </View>
            </View>


            {openCal && (
                <CalenderModal
                     visible={openCal}
                    dateRange={dateRange}
                    onChange={event => {
                        setDateRange(event)
                        getSummaryDataFetch()
                    }}
                    close={() => setOpenCal(false)}
                    maxDate={new Date()}
                />
            )}

            <Container paddingBottom={80}>
                {loading ? (
                    <Spinner visible={loading} textContent="Loading..." />
                ) : (
                    <View className="mb-0">
                        <Spinner visible={isDownloadLoading} textContent="Loading..." />
                        <TailInfo summaryData={summaryData} onPressDownloadHandler={onPressDownloadHandler} />
                        <View className="w-full h-[1px] bg-gray-200 my-4" />
                        <PieChartInfo piechartData={summaryData?.pie_chart} />
                        <View className="w-full h-[1px] bg-gray-200 my-4" />
                        <BarChartInfo rawData={summaryData?.barchart || {}} />
                    </View>
                )}
            </Container>
            <CustomFooter />
        </View>
    )
}



export default PorfitLoss;
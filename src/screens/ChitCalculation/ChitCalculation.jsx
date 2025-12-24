import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomHeader from "../../component/Header/CustomHeader";
import Container from "../../component/Container/Container";
import CustomFooter from "../../component/Footer/CustomFooter";
import TextInputBox from "../../component/TextInputBox/TextInputBox";
import CustomButton from "../../component/Button/CustomButton";
import CalculatorIcon from "../../assets/svg-component/CalculatorIcon";
import PaymentDetails from "./PaymentDetails";
import ChitFundTable from "./ChitFundTable";
import ChitBarChart from "./ChitBarChart";

function ChitCalculation() {
    // State for inputs
    const [chitAmount, setChitAmount] = useState("");
    const [totalMonth, setTotalMonth] = useState("");
    const [totalMembers, setTotalMembers] = useState("");
    const [commission, setCommission] = useState("");
    const [auctionAmount, setAuctionAmount] = useState("");
    const [currentChitMonth, setCurrentChitMonth] = useState("");

    // useEffect(() => {
    //     onPressCalculationHandler(false);
    // }, [chitAmount, totalMonth, totalMembers, commission, auctionAmount, currentChitMonth])


    const [errors, setErrors] = useState({
        chitAmount: "",
        totalMonth: "",
        totalMembers: "",
        commission: "",
        auctionAmount: "",
        currentChitMonth: "",
    });
    const [isShownChart, setIsShownChart] = useState(false);

    const [displayInfo, setDisplayInfo] = useState({
        commission: "",
        auctionAmount: "",
        dividend: "",
        netPay: "",
        interestRate: "",
        perPersonChitAmt: "",
        chitAmount: "",
        totalMembers: "",
        currentChitMonth: "",
    });

    const [chartsInfo, setChartsInfo] = useState({
        chitAmount: "",
        currentChitAmount: "",
        difference: "",
        totalAmount: "",
    })

    // State for calculation results    
    const onPressCalculationHandler = (val) => {
        if (val && (chitAmount === "" || totalMonth === "" || totalMembers === "" || commission === "" || auctionAmount === "" || currentChitMonth === "")) {
            setErrors({
                chitAmount: chitAmount === "" ? "Chit Amount is required" : "",
                totalMonth: totalMonth === "" ? "Total Month is required" : "",
                totalMembers: totalMembers === "" ? "Total Members is required" : "",
                commission: commission === "" ? "Commission is required" : "",
                auctionAmount: auctionAmount === "" ? "Auction Amount is required" : "",
                currentChitMonth: currentChitMonth === "" ? "Current Chit Month is required" : "",
            });
            return;
        }

        if (!val && (chitAmount === "" || totalMonth === "" || totalMembers === "" || commission === "" || auctionAmount === "" || currentChitMonth === "")) {
            return false;
        }
        let commissionAmount = Number(chitAmount) * Number(commission / 100);
        const dividend = (Number(auctionAmount) - Number(commissionAmount)) / Number(totalMembers);
        const netPayable = Number(chitAmount) - Number(auctionAmount);
        const remainingMonths = Number(totalMonth) - Number(currentChitMonth);
        const perPersonContribution = ((Number(chitAmount) / Number(totalMembers)) - Number(dividend));
        /**  
         *  
         * interestRate = ((( auction discount - commission  ) / (net payable amount) ) / Remaining Months ) * 100;
         * 
         * */
        const interestRate = parseFloat((((Number(auctionAmount) - Number(commissionAmount)) / Number(netPayable)) / Number(remainingMonths)) * 100).toFixed(2);
        


        setDisplayInfo({
            commission: commissionAmount,
            auctionAmount: auctionAmount,
            dividend: dividend,
            netPay: netPayable,
            interestRate: interestRate,
            perPersonChitAmt: perPersonContribution,
            chitAmount: chitAmount,
            totalMembers: totalMembers,
            currentChitMonth: currentChitMonth,
        });

        setChartsInfo({
            chitAmount: Number(chitAmount) - Number(commissionAmount),
            currentChitAmount: netPayable,
            difference: (Number(auctionAmount) - Number(commissionAmount)),
            totalAmount: Number(chitAmount),
        });

        setIsShownChart(true);
        setErrors({
            chitAmount: "",
            totalMonth: "",
            totalMembers: "",
            commission: "",
            auctionAmount: "",
            currentChitMonth: "",
        });

    }
    console.log("==== Display Info: ", displayInfo);
    const onPressClearHandler = () => {
        setChitAmount("");
        setTotalMonth("");
        setCommission("");
        setTotalMembers("");
        setAuctionAmount("");
        setCurrentChitMonth("");

        setDisplayInfo({
            commission: "",
            auctionAmount: "",
            dividend: "",
            netPay: "",
            interestRate: "",
            perPersonChitAmt: "",
            chitAmount: "",
            totalMembers: "",
            currentChitMonth: "",
        });

        setErrors({
            chitAmount: "",
            totalMonth: "",
            totalMembers: "",
            commission: "",
            auctionAmount: "",
            currentChitMonth: "",
        });
        isShownChart && setIsShownChart(false);
    }


    return (
        <View className="flex-1 bg-white">
            <CustomHeader name="Chit Calculator" isBackIcon={true} />
            <Container paddingBottom={80}>
                <View style={{ marginTop: -15 }}>
                    <View className="flex-row space-x-4">
                        <View className="flex-1">
                            <TextInputBox
                                required={true}
                                placeholder="Chit Amount"
                                value={chitAmount}
                                label="Chit Amount"
                                onChangeText={(text) => setChitAmount(text)}
                                keyboardType="numeric"
                                errorMessage={errors.chitAmount}
                                isCurrency={true}
                            />
                        </View>
                        <View className="flex-1">
                            <TextInputBox
                                required={true}
                                placeholder="Total Month"
                                label="Total Month"
                                value={totalMonth}
                                onChangeText={(text) => setTotalMonth(text)}
                                keyboardType="numeric"
                                errorMessage={errors.totalMonth}
                            />
                        </View>
                    </View>
                    <View className="flex-row space-x-4">
                        <View className="flex-1">
                            <TextInputBox
                                required={true}
                                placeholder="Commission Percentage"
                                label="Commission Percentage"
                                value={commission}
                                onChangeText={(text) => setCommission(text)}
                                keyboardType="numeric"
                                errorMessage={errors.commission}
                                isPercentage={true}
                            />

                        </View>
                        <View className="flex-1">
                            <TextInputBox
                                required={true}
                                placeholder="Total Members"
                                label="Total Members"
                                value={totalMembers}
                                onChangeText={(text) => setTotalMembers(text)}
                                keyboardType="numeric"
                                errorMessage={errors.totalMembers}
                            />
                        </View>
                    </View>
                    <View className="flex-row space-x-4">
                        <View className="flex-1">
                            <TextInputBox
                                required={true}
                                placeholder="Auction Amount"
                                label="Auction Amount"
                                value={auctionAmount}
                                onChangeText={(text) => setAuctionAmount(text)}
                                keyboardType="numeric"
                                errorMessage={errors.auctionAmount}
                                isCurrency={true}
                            />
                        </View>
                        <View className="flex-1 justify-center mt-1">
                            <TextInputBox
                                required={true}
                                placeholder="Current Chit Month"
                                label="Current Chit Month"
                                value={currentChitMonth}
                                onChangeText={(text) => setCurrentChitMonth(text)}
                                keyboardType="numeric"
                                errorMessage={errors.currentChitMonth}
                                isCurrency={false}
                            />

                        </View>
                    </View>
                    <View className="flex-row space-x-4">
                        <View className="flex-1">
                            <CustomButton
                                title="Clear"
                                gapClass="ml-1"
                                onPress={onPressClearHandler}
                                containerClass="bg-gray-800"
                            />
                        </View>
                        <View className="flex-1">
                            <CustomButton
                                title="Share"
                                gapClass="ml-1"
                                onPress={() => { }}
                                containerClass="bg-gray-400"
                            />
                        </View>
                        <View className="flex-1">
                            <CustomButton
                                title="Image"
                                gapClass="ml-1"
                                onPress={() => { }}
                                containerClass="bg-gray-400"

                            />
                        </View>
                        <View className="flex-1">
                            <CustomButton
                                title="Calc"
                                gapClass="ml-1"
                                onPress={() => onPressCalculationHandler(true)}
                            />
                        </View>
                    </View>
                    <ChitFundTable displayInfo={displayInfo} />
                    {isShownChart && <ChitBarChart data={chartsInfo} />}
                    <View className="bg-gray-520 p-4 border border-gray-100 mb-4 rounded-lg">
                        <Text className="text-custom-companytxt text-xs font-normal">
                            <Text className="font-bold">Disclaimer:</Text> This is based on values provided.
                        </Text>
                    </View>


                </View>
            </Container>
            <CustomFooter />
        </View>
    );
}



export default ChitCalculation;

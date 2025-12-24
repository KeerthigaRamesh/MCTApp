import React from 'react';
import { View, Text } from 'react-native';
import { formatAmount } from '../../utils';

const ChitFundTable = ({displayInfo}) => {
  console.log("====displayInfo", displayInfo);
  const cellStyle = "border border-gray-100 py-4 px-2 text-center";

  return (
    <View className="my-4 rounded-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <View className="flex-row bg-primary">
        <Text className="flex-1 text-white font-semibold text-left py-2 px-2">
          ChitFund  {`(${displayInfo?.currentChitMonth}/${displayInfo?.totalMembers})`}
        </Text>
        <Text className="flex-1 text-white font-semibold text-right py-2 px-2">
          {displayInfo?.chitAmount != "" ? formatAmount(displayInfo?.chitAmount) : ""}
        </Text>
      </View>

      {/* Table Header */}
      <View className="flex-row">
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Commission</Text>
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Auction</Text>
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Dividend</Text>
      </View>

      {/* Table Row 1 */}
      <View className="flex-row">
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{formatAmount(displayInfo?.commission)}</Text>
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{formatAmount(displayInfo?.auctionAmount)}</Text>
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{formatAmount(displayInfo?.dividend)}</Text>
      </View>

      {/* Table Header 2 */}
      <View className="flex-row">
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Net Payable</Text>
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Interest Rate</Text>
        <Text className={`flex-1 font-semibold text-gray-700 ${cellStyle}`}>Chit Amount</Text>
      </View>

      {/* Table Row 2 */}
      <View className="flex-row">
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{formatAmount(displayInfo?.netPay)}</Text>
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{displayInfo?.interestRate} {displayInfo?.interestRate != '' && '%'}</Text>
        <Text className={`flex-1 text-blue-700 font-bold ${cellStyle}`}>{formatAmount(displayInfo?.perPersonChitAmt)}</Text>
      </View>
    </View>
  );
};

export default ChitFundTable;

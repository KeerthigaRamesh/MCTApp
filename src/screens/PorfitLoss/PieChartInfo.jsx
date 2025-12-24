import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import DownloadWhiteIcon from '../../assets/svg-component/DownloadWhiteIcon';
import { formatAmount } from '../../utils';

const screenWidth = Dimensions.get('window').width;

function PieChartInfo({ piechartData }) {
    const data = [
        piechartData?.profit_percentage || 0,
        piechartData?.loss_percentage || 0,
    ];

    const colors = ['#0DBF88', '#FF4E4E'];

    const pieData = [
        {
            name: 'Profit',
            population: data[0],
            color: colors[0],
            legendFontColor: '#000',
            legendFontSize: 12,
        },
        {
            name: 'Loss',
            population: data[1],
            color: colors[1],
            legendFontColor: '#000',
            legendFontSize: 12,
        },
    ].filter(item => item.population > 0);

    const legendData = [
        {
            label: 'Profit',
            color: '#0DBF88',
            amount: piechartData?.profit_amount,
        },
        {
            label: 'Loss',
            color: '#FF4E4E',
            amount: piechartData?.loss_amount,
        },
    ];

    return (
        <View className="px-2 py-2">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-lg text-custom-heading font-bold mb-4">
                    P/L Overall Summary
                </Text>
            </View>

            {/* Pie Chart */}
            <PieChart
                data={pieData}
                width={screenWidth}
                height={280}
                chartConfig={{
                    color: () => '#000',
                }}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="0"
                center={[0, 0]}
                absolute={false}
            />

            {/* Legend */}
            <View className="flex-1 justify-end w-[40%] ml-auto">
                {legendData.map((item, index) => (
                    <View key={index} className="flex-row items-center mb-2">
                        <View
                            style={[
                                styles.legendColor,
                                { backgroundColor: item.color },
                            ]}
                        />
                        <Text className="text-custom-heading text-sm font-normal">
                            {item.label}: {formatAmount(item.amount)}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    legendColor: {
        width: 10,
        height: 10,
        borderRadius: 10,
        marginRight: 8,
    },
});

export default PieChartInfo;

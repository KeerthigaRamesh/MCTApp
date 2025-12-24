import React from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

function BarChartInfo({ rawData }) {
    const screenWidth = Dimensions.get('window').width;

    const colors = ['#0DBF88', '#FF4E4E']; // Profit, Loss

    const sortedData = Object.entries(rawData).sort(
        ([a], [b]) => new Date(a) - new Date(b)
    );

    const data = sortedData.map(([, { profit, loss }]) => profit - loss);
    const xLabels = sortedData.map(([date]) => date);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: '2-digit',
            month: 'short',
        });
    };

    const legendData = [
        { label: 'Profit', color: colors[0] },
        { label: 'Loss', color: colors[1] },
    ];

    return (
        <View className="px-2 py-2">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-lg text-custom-heading font-bold mb-4">
                    P/L Overall Summary
                </Text>
            </View>

            {/* Chart */}
            <BarChart
                data={{
                    labels: xLabels.map(formatDate),
                    datasets: [
                        {
                            data,
                            colors: data.map(value =>
                                value >= 0
                                    ? () => colors[0]
                                    : () => colors[1]
                            ),
                        },
                    ],
                }}
                width={screenWidth - 20}
                height={300}
                fromZero={false}
                withCustomBarColorFromData
                flatColor
                showValuesOnTopOfBars={false}
                chartConfig={{
                    backgroundGradientFrom: '#ffffff',
                    backgroundGradientTo: '#ffffff',
                    decimalPlaces: 0,
                    barPercentage: 0.6,
                    color: () => '#000',
                    labelColor: () => 'gray',
                    propsForBackgroundLines: {
                        stroke: '#e0e0e0',
                    },
                }}
                style={{ marginTop: 10 }}
            />

            {/* Legend */}
            <View className="flex-row justify-between py-4">
                {legendData.map(item => (
                    <View key={item.label} className="flex-row items-center mb-2">
                        <View
                            style={[
                                styles.legendColor,
                                { backgroundColor: item.color },
                            ]}
                        />
                        <Text>{item.label}</Text>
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

export default BarChartInfo;

import React, { useEffect, useState } from 'react';
import { View, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const ChitBarChart = ({ data }) => {
  const [barData, setBarData] = useState([0, 0, 0]);

  const labels = ['Chit Amount', 'Current Chit', 'Difference'];

  useEffect(() => {
    if (data) {
      const chitAmount = Number(data?.chitAmount) || 0;
      const currentChit = Number(data?.currentChitAmount) || 0;
      const difference = Number(data?.difference) || 0;

      setBarData([chitAmount, currentChit, difference]);
    }
  }, [data]);

  const valuesOnly = barData;
  const yMin = Math.min(...valuesOnly, 0);
  const yMax = Math.max(...valuesOnly, data?.totalAmount || 0);

  return (
    <View style={{ height: 350, paddingBottom: 20, paddingLeft: 10, paddingRight: 10 }}>
      <BarChart
        data={{
          labels,
          datasets: [
            {
              data: barData,
              colors: [
                () => '#4CAF50',
                () => '#FBC02D',
                () => '#E53935',
              ],
            },
          ],
        }}
        width={screenWidth - 20}
        height={300}
        fromZero={yMin >= 0}
        withCustomBarColorFromData
        flatColor
        showValuesOnTopOfBars
        yAxisLabel=""
        chartConfig={{
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',
          decimalPlaces: 0,
          barPercentage: 0.5,
          color: () => '#000',
          labelColor: () => '#000',
          propsForBackgroundLines: {
            stroke: '#e0e0e0',
          },
        }}
        style={{ marginTop: 10 }}
      />
    </View>
  );
};

export default ChitBarChart;

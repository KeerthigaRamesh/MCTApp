import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import moment from 'moment';
import colors from '../Colors/colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
 
const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

const CustomDatePicker = ({ fromDate, toDate, onSelectDate, onClose }) => {
  const today = moment();
  const [currentMonth, setCurrentMonth] = useState(today.month());
  const [currentYear, setCurrentYear] = useState(today.year());

  const [selectedFrom, setSelectedFrom] = useState(fromDate);
  const [selectedTo, setSelectedTo] = useState(toDate);

  const onDatePress = (date) => {
    if (!selectedFrom || (selectedFrom && selectedTo)) {
      setSelectedFrom(date);
      setSelectedTo(null);
    } else if (!selectedTo) {
      if (moment(date).isBefore(selectedFrom)) {
        setSelectedFrom(date);
        setSelectedTo(null);
      } else {
        setSelectedTo(date);
        const formattedFrom = moment(selectedFrom).format('YYYY-MM-DD');
        const formattedTo = moment(date).format('YYYY-MM-DD');
        onSelectDate && onSelectDate(formattedFrom, formattedTo);
        onClose && onClose();
      }
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  const renderDates = () => {
    const days = [];
    const startDay = moment({ year: currentYear, month: currentMonth, day: 1 }).day();
    const totalDays = daysInMonth(currentYear, currentMonth);

    for (let i = 0; i < startDay; i++) {
      days.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const date = moment({ year: currentYear, month: currentMonth, day: d });
      let bgColor = '#fff';
      let textColor = 'black';

      if (
        selectedFrom &&
        selectedTo &&
        date.isBetween(moment(selectedFrom), moment(selectedTo), 'day', '[]')
      ) {
        bgColor = 'lightgray';
      }

      if (selectedFrom && date.isSame(moment(selectedFrom), 'day')) {
        bgColor = colors.primary;
        textColor = 'white';
      } else if (selectedTo && date.isSame(moment(selectedTo), 'day')) {
        bgColor = colors.primary;
        textColor = 'white';
      }

      days.push(
        <TouchableOpacity
          key={d}
          style={[styles.dayCell, { backgroundColor: bgColor }]}
          onPress={() => onDatePress(date.toDate())}
        >
          <Text style={{ color: textColor, fontSize: 13 }}>{d}</Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={handlePrevMonth}>
          <FontAwesome name="angle-left" size={30} color={colors.primary} />
        </TouchableOpacity>

        <Text style={styles.monthHeader}>
          {moment({ year: currentYear, month: currentMonth }).format('MMMM YYYY')}
        </Text>

        <TouchableOpacity onPress={handleNextMonth}>
          <FontAwesome name="angle-right" size={30} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>{renderDates()}</View>
    </View>
  );
};

export default CustomDatePicker;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  monthHeader: {
    fontSize:15, // ✅ responsive
    fontWeight: 'bold',
    color: '#000',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
    borderRadius: 4,
  },
});

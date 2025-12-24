import React, { useState } from 'react';
import { View, Modal, Pressable, Text } from 'react-native';
import { styled } from 'nativewind';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';

const StyledView = styled(View);
const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

function CalenderModal({ close = () => {}, dateRange, onChange = () => {}, maxDate }) {
  const today = dayjs();
  const oneMonthAgo = today.subtract(1, 'month');

  const [pickerVisible, setPickerVisible] = useState(false);
  const [activeField, setActiveField] = useState(null); // 'from' or 'to'

  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) {
      if (activeField === 'from') {
        onChange({ startDate: selectedDate || new Date(), endDate: dateRange?.endDate || new Date()});
      } else if (activeField === 'to') {
        onChange({ startDate: dateRange?.startDate || new Date(), endDate: selectedDate || new Date() });
      }
    }
    setPickerVisible(false);
    setActiveField(null);
  };

  const handleClear = () => {
    onChange({ startDate: oneMonthAgo.toDate(), endDate: today.toDate() });
    close(false);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true}
      onRequestClose={() => close(false)}
    >
      <StyledView
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
      >
        <StyledView className="w-[90%] bg-white rounded-lg px-2 relative">
          <StyledPressable
            className="absolute top-1 right-2"
            onPress={() => close(false)}
          >
            <StyledText className="text-custom-heading text-xl font-bold">×</StyledText>
          </StyledPressable>

          <StyledView className="w-full my-10">
            <View className="mb-3">
              <Text className="border border-gray-200 px-2 rounded-lg py-4 text-custom-companytxt text-base font-normal text-center">
                {`${moment(dateRange?.startDate).format("DD/MM/YYYY")} - ${moment(dateRange?.endDate).format("DD/MM/YYYY")}`}
              </Text>
            </View>

            <StyledPressable
              className="mb-4 border border-gray-300 px-4 py-3 rounded-lg bg-gray-100"
              onPress={() => {
                setActiveField('from');
                setPickerVisible(true);
              }}
            >
              <StyledText className="text-black text-base font-medium text-center">
                From Date: {moment(dateRange?.startDate).format("DD/MM/YYYY")}
              </StyledText>
            </StyledPressable>

            <StyledPressable
              className="mb-4 border border-gray-300 px-4 py-3 rounded-lg bg-gray-100"
              onPress={() => {
                setActiveField('to');
                setPickerVisible(true);
              }}
            >
              <StyledText className="text-black text-base font-medium text-center">
                To Date: {moment(dateRange?.endDate).format("DD/MM/YYYY")}
              </StyledText>
            </StyledPressable>

             

            <StyledPressable
              className="mt-2 py-2"
              onPress={handleClear}
            >
              <StyledText className="text-red-500 text-center font-normal">Clear</StyledText>
            </StyledPressable>
          </StyledView>

          {pickerVisible && (
            <DateTimePicker
              value={
                activeField === 'from'
                  ? new Date(dateRange?.startDate) || new Date()
                  : new Date(dateRange?.endDate) || new Date()
              }
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={activeField === 'to' ? dateRange?.startDate : null}
              maximumDate={maxDate}
              themeVariant="light"
            />
          )}
        </StyledView>
      </StyledView>
    </Modal>
  );
}

export default CalenderModal;

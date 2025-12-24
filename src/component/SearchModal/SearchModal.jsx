import React from 'react';
import { View, Modal, Pressable, Text } from 'react-native';
import { styled } from 'nativewind';
import moment from 'moment';
import dayjs from 'dayjs';
import CustomDatePicker from '../CustomDateRange/CustomDatePicker';

const StyledView = styled(View);
const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

function CalenderModal({ visible, close = () => {}, dateRange, onChange = () => {}, maxDate }) {
  const today = dayjs();
  const oneMonthAgo = today.subtract(1, 'month');

  const handleDateSelect = (from, to) => {
    onChange({ startDate: from, endDate: to });
    close(false);
  };

  const handleClear = () => {
    onChange({ startDate: oneMonthAgo.toDate(), endDate: today.toDate() });
    close(false);
  };

  return (
    <Modal
      animationType="slide"
  transparent={true}
  visible={visible} // ← now controlled by parent
  onRequestClose={() => close(false)}

        >
      <StyledView
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
      >
        <StyledView className="w-[90%] bg-white rounded-lg px-2 relative">
          {/* Close Button */}
          <StyledPressable
            className="absolute top-1 right-2"
            onPress={() => close(false)}
          >
            <StyledText className="text-custom-heading text-xl font-bold">×</StyledText>
          </StyledPressable>

          {/* Date Display */}
          <StyledView className="w-full my-10">
            <View className="mb-3">
              <Text className="border border-gray-200 px-2 rounded-lg py-4 text-custom-companytxt text-base font-normal text-center">
                {dateRange?.startDate && dateRange?.endDate
                  ? `${moment(dateRange.startDate).format("DD/MM/YYYY")} - ${moment(dateRange.endDate).format("DD/MM/YYYY")}`
                  : 'Select Date Range'}
              </Text>
            </View>

            {/* ✅ Custom Date Picker */}
            <CustomDatePicker
              fromDate={dateRange?.startDate}
              toDate={dateRange?.endDate}
              maxDate={maxDate}
              onSelectDate={handleDateSelect}
              onClose={() => close(false)}
            />
          </StyledView>

          {/* Done Button */}
          <StyledPressable
            className="bg-[#356071] py-3 rounded-full items-center mb-3"
            onPress={() => close(false)}
          >
            <StyledText className="text-white text-sm">Done</StyledText>
          </StyledPressable>

          {/* Clear Button */}
          <StyledPressable
            className="border border-gray-300 py-3 rounded-full items-center mb-6"
            onPress={handleClear}
          >
            <StyledText className="text-gray-500 text-sm">Clear</StyledText>
          </StyledPressable>
        </StyledView>
      </StyledView>
    </Modal>
  );
}

export default CalenderModal;

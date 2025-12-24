import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated } from "react-native";
import Svg, { Circle } from "react-native-svg";

const LiveIndicator = () => {
  const radius1 = useRef(new Animated.Value(10)).current;
  const opacity1 = useRef(new Animated.Value(1)).current;

  const radius2 = useRef(new Animated.Value(10)).current;
  const opacity2 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animateCircle = (radius, opacity, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(radius, {
              toValue: 40,
              duration: 1500,
              useNativeDriver: false,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 1500,
              useNativeDriver: false,
            }),
          ]),
          Animated.parallel([
            Animated.timing(radius, {
              toValue: 10,
              duration: 0,
              useNativeDriver: false,
            }),
            Animated.timing(opacity, {
              toValue: 1,
              duration: 0,
              useNativeDriver: false,
            }),
          ]),
        ])
      ).start();
    };

    animateCircle(radius1, opacity1, 0);
    animateCircle(radius2, opacity2, 600);
  }, []);

  return (
    <View style={styles.container}>
      <Svg width="30" height="30" viewBox="0 0 100 100">
        {/* Center Dot */}
        <Circle cx="50" cy="50" r="10" fill="red" />

        {/* Ripple 1 */}
        <AnimatedCircle
          radius={radius1}
          opacity={opacity1}
        />

        {/* Ripple 2 */}
        <AnimatedCircle
          radius={radius2}
          opacity={opacity2}
        />
      </Svg>
    </View>
  );
};

const AnimatedCircle = ({ radius, opacity }) => (
  <AnimatedCircleInner
    cx="50"
    cy="50"
    fill="none"
    stroke="red"
    strokeWidth="2"
    r={radius}
    opacity={opacity}
  />
);

const AnimatedCircleInner = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
});

export default LiveIndicator;

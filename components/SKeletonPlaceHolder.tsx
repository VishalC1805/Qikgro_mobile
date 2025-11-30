import React, { useRef, useEffect } from "react";
import { View, StyleSheet, Animated, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const SkeletonPlaceHolder = () => {
  const translateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateX, {
        toValue: width,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, [translateX]);

  return (
    <View style={styles.skeletonContainer}>
      <Animated.View
        style={[
          styles.skeleton,
          {
            transform: [{ translateX }],
          },
        ]}>
        <LinearGradient
          colors={["#ccc", "#e6e6e6", "#ccc"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  skeletonContainer: {
    width: "100%",
    height: 360,
    backgroundColor: "#ccc", // $color-base
    overflow: "hidden",
    position: "relative",
  },
  skeleton: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  gradient: {
    flex: 1,
    width: "100%",
  },
});

export default SkeletonPlaceHolder;

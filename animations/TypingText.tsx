import React, { useState, useEffect } from "react";
import { Text, StyleSheet, View, Animated } from "react-native";

interface TypingTextProps {
  text: string;
  speed?: number;
}

const TypingText: React.FC<TypingTextProps> = ({ text, speed = 100 }) => {
  const [opacityValues] = useState<Animated.Value[]>(() =>
    Array.from({ length: text.length + 1 }, () => new Animated.Value(0))
  );

  useEffect(() => {
    const animationSequence = opacityValues.map((value, index) =>
      Animated.timing(value, {
        toValue: 1,
        duration: speed,
        delay: index * speed,
        useNativeDriver: false,
      })
    );

    Animated.stagger(speed / 2, animationSequence).start();
  }, [text, speed, opacityValues]);

  return (
    <View style={styles.container}>
      {text.split("").map((char, index) => (
        <Animated.Text
          key={index}
          style={[styles.text, { opacity: opacityValues[index] }]}>
          {char}
        </Animated.Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    bottom: 90,
  },
  text: {
    color: "white",
    fontSize: 21,
  },
});

export default TypingText;

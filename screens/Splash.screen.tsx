import React, { useEffect, useCallback } from "react";
import { View, Image, StyleSheet } from "react-native";
import TypingText from "../animations/TypingText";

interface SplashScreenProps {
  navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const navigateToOnBoarding = useCallback(() => {
    navigation.navigate("OnboardingScreen");
  }, [navigation]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigateToOnBoarding();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [navigateToOnBoarding]);

  return (
    <View style={styles.container}>
      <Image source={require("../assets/QG-logo.png")} style={styles.logo} />
      <TypingText text="Where Brands Meet Influence" speed={40} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4267b2",
  },
  logo: {
    width: 350,
    height: 350,
  },
  text: {
    color: "white",
    bottom: 90,
    fontSize: 24,
  },
});

export default SplashScreen;

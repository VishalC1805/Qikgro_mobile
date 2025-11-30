import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { Entypo } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import { OtpData } from "./OTP.screen";
import * as SecureStore from "expo-secure-store";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const ForgotPasswordScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const [email, setEmail] = useState("");

  const showToast = (
    errorType: "error" | "success" | "info",
    errorText1: string,
    errorText2: string
  ) => {
    Toast.show({
      type: errorType,
      text1: errorText1,
      text2: errorText2,
      text1Style: { fontSize: 15 },
      text2Style: { fontSize: 12 },
    });
  };

  const backBtnPressed = () => {
    navigation.goBack();
  };

  const onChangeEmail = (inputText: string) => {
    setEmail(inputText);
  };

  const requestForForgotPassword = async () => {
    const forgotPasswordApi = `${API_HOSTNAME}/users/forgot-password`;
    try {
      const response = await axios.post(forgotPasswordApi, { email: email });
      return { data: response.data, status: response.status };
    } catch (error: any) {
      showToast("error", "OTP Enable to Sent", error.response.message);
      return false;
    }
  };

  const submitBtnPressed = async () => {
    const emailRegex = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email === "") {
      showToast("error", "Error!", "Please enter your Email address.");
    } else if (!emailRegex.test(email)) {
      showToast("error", "Error!", "Invalid email format.");
    } else {
      const data = await requestForForgotPassword();
      if (data && data.status === 201) {
        await saveOtpData(data.data);
        navigation.navigate("otpScreen");
        showToast("success", "OTP Sent", "OTP has been sent to your Email.");
      }
    }
  };

  const saveOtpData = async (userData: OtpData): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(userData);
      await SecureStore.setItemAsync("otpData", jsonValue);
    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}>
        <AntDesign name="arrowleft" size={26} color="#4267B2" />
      </TouchableOpacity>
      <View style={styles.mainContentView}>
        <View>
          <Image
            source={require("../assets/forgotPassword.jpg")}
            style={styles.forgotPasswordImage}
          />
        </View>
        <Text style={styles.mainHeadingText}>Forgot Password </Text>
        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 10,
          }}>
          <TextInput
            style={styles.input}
            onChangeText={onChangeEmail}
            value={email}
            placeholder="Enter Your Email"
            placeholderTextColor="#B1B1B1"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Entypo
            name="email"
            size={20}
            color="#4267B2"
            style={styles.lockIcon}
          />
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={submitBtnPressed}>
          <Text style={styles.btnText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  mainContentView: {
    width: "100%",
    alignItems: "center",
  },
  mainHeadingText: {
    color: "#4267B2",
    fontWeight: "500",
    fontSize: 25,
  },
  input: {
    width: "80%",
    height: 40,
    paddingHorizontal: 40,
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
  },
  lockIcon: {
    position: "absolute",
    left: boxSize / 8,
  },
  confirmButton: {
    width: "80%",
    height: boxSize / 10,
    backgroundColor: "#4267B2",
    marginTop: boxSize / 20,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  forgotPasswordImage: {
    width: boxSize / 1.7,
    height: boxSize / 1.7,
  },
});

export default ForgotPasswordScreen;

import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import Colors from "../constants/Colors";
import * as SecureStore from "expo-secure-store";
import axios from "axios";
import { API_HOSTNAME } from "@env";
import { UserData } from "./SignIn.screen";

interface Token {
  access_token: string;
  expiresIn: string;
}

interface User {
  is_active: boolean;
  role: string;
}

export interface OtpData {
  message: string;
  token: Token;
  user: User;
}

const OTPScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [userOtpData, setUserOtpData] = useState<OtpData | null>(null);
  const [otp, setOtp] = useState<string>("");
  const [access_token, setAccess_token] = useState<string>("");

  useEffect(() => {
    const fetchOtpData = async () => {
      const otpUserData = await getOtpData();
      if (otpUserData && otpUserData.token) {
        setAccess_token(otpUserData.token.access_token);
      }
    };
    fetchOtpData();
  }, []);

  const getOtpData = async (): Promise<OtpData | null> => {
    try {
      const jsonValue = await SecureStore.getItemAsync("otpUserData");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error retrieving user data:", error);
      return null;
    }
  };
  const saveUserData = async (userData: UserData): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(userData);
      await SecureStore.setItemAsync("userData", jsonValue);
    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };

  const handleOtpSubmit = async () => {
    const otpVerificationApi = `${API_HOSTNAME}/users/verify-otp`;
    if (access_token) {
      try {
        const response = await axios.post(
          otpVerificationApi,
          { otp },
          {
            headers: {
              Authorization: `Bearer ${access_token}`,
            },
          }
        );
      } catch (error: any) {
        if (error.response.status === 401) {
        } else if (error.response.status === 410) {
        }
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      {Platform.OS == "ios" ? (
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.keyboardAvoidingView}>
          <View style={styles.container}>
            <Text style={styles.heading}>Verify Your Email</Text>
            <Text style={styles.text}>
              Enter 4 digits code received on your email
            </Text>
            <Text style={styles.text}>example@gmail.com</Text>
            <View style={styles.otpContainer}>
              <OTPInputView
                style={styles.otpInputView}
                pinCount={4}
                autoFocusOnLoad={false}
                codeInputFieldStyle={styles.inputField}
                codeInputHighlightStyle={{ borderColor: "#2ab12f" }}
                onCodeFilled={(code) => {
                  setOtp(code);
                }}
              />
              <TouchableOpacity style={styles.submitButton}>
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      ) : (
        <KeyboardAvoidingView style={styles.keyboardAvoidingView}>
          <View style={styles.container}>
            <Text style={styles.heading}>Verify Your Email</Text>
            <Text style={styles.text}>
              Enter 4 digits code received on your email
            </Text>
            <Text style={styles.text}>example@gmail.com</Text>
            <View style={styles.otpContainer}>
              <OTPInputView
                style={styles.otpInputView}
                pinCount={4}
                autoFocusOnLoad={false}
                codeInputFieldStyle={styles.inputField}
                codeInputHighlightStyle={{ borderColor: "#fdc100" }}
                onCodeFilled={(code) => {
                  setOtp(code);
                }}
              />
              <TouchableOpacity
                style={styles.submitButton}
                onPress={() => handleOtpSubmit()}>
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  safeAreaView: { flex: 1 },
  keyboardAvoidingView: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    alignItems: "center",
  },
  heading: { fontSize: 36, marginVertical: 60, color: "#111" },
  text: {
    fontSize: 18,
    color: "#111",
  },
  otpContainer: {
    width: "100%",
    paddingHorizontal: 22,
  },
  otpInputView: {
    width: "100%",
    height: 200,
    paddingHorizontal: 32,
  },
  inputField: {
    width: 30,
    height: 45,
    fontSize: 22,
    color: Colors.darkText,
    fontWeight: "900",
    borderWidth: 0,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
  },
  submitButton: {
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingVertical: 16,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
  },
});

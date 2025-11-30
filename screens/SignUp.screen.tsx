import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Platform,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
} from "react-native";
import * as Animatable from "react-native-animatable";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Feather from "react-native-vector-icons/Feather";
import Colors from "../constants/Colors";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import * as SecureStore from "expo-secure-store";

interface ErrorMessages {
  first_name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

interface Token {
  access_token: string;
  expiresIn: string;
}

interface User {
  is_active: boolean;
  role: string;
}

interface UserData {
  message: string;
  token: Token;
  user: User;
}

const SignUpScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [errors, setErrors] = useState<ErrorMessages>({
    first_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [signUpDetails, setSignUpDetails] = useState({
    first_name: "",
    last_name: "",
    email: "",
    user_password: "",
    role: "influencer",
  });

  const [signUpData, setSignUpData] = useState({
    confirm_password: "",
    check_textInputChange: false,
    secureTextEntry: true,
    confirm_secureTextEntry: true,
  });

  const saveOtpUserData = async (userData: UserData): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(userData);
      await SecureStore.setItemAsync("otpUserData", jsonValue);
    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };
  const signUpHandler = async () => {
    if (
      signUpDetails.first_name.length < 3 ||
      signUpDetails.first_name.length > 30
    ) {
      setErrors((prev) => ({
        ...prev,
        first_name: "First name must be between 3 and 30 characters.",
      }));
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpDetails.email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Email must be in a valid format.",
      }));
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/;
    if (!passwordRegex.test(signUpDetails.user_password)) {
      setErrors((prev) => ({
        ...prev,
        password:
          "Password must contain at least one uppercase letter, one digit, and be at least 6 characters long.",
      }));
    }

    // Replace with your actual confirm password state
    if (signUpDetails.user_password !== signUpData.confirm_password) {
      setErrors((prev) => ({
        ...prev,
        cons: "Password and confirm password must match.",
      }));
    }

    if (
      errors.first_name?.length === 0 &&
      errors.password?.length === 0 &&
      errors.confirmPassword?.length === 0
    ) {
      const signUpApi = `${API_HOSTNAME}/users/register`;
      try {
        console.log("handle sign up for influencer");
        // const { data } = await axios.post(signUpApi, signUpDetails);
        // await saveOtpUserData(data);
        navigation.navigate("otpScreen");
      } catch (error) {
        console.log(error);
      }
    }
  };

  const navigateToOtpScreen = () => {
    navigation.navigate("otpScreen");
  };

  const textInputChange = (val: string, inputField: string) => {
    if (val.length !== 0) {
      setSignUpDetails({
        ...signUpDetails,
        [inputField]: val,
      });
      setSignUpData({
        ...signUpData,
        check_textInputChange: true,
      });
    } else {
      setSignUpDetails({
        ...signUpDetails,
        [inputField]: val,
      });
      setSignUpData({
        ...signUpData,
        check_textInputChange: false,
      });
    }
  };

  const handlePasswordChange = (val: string) => {
    setSignUpDetails({
      ...signUpDetails,
      user_password: val,
    });
  };

  const handleConfirmPasswordChange = (val: string) => {
    setSignUpData({
      ...signUpData,
      confirm_password: val,
    });
  };

  const updateSecureTextEntry = () => {
    setSignUpData({
      ...signUpData,
      secureTextEntry: !signUpData.secureTextEntry,
    });
  };

  const updateConfirmSecureTextEntry = () => {
    setSignUpData({
      ...signUpData,
      confirm_secureTextEntry: !signUpData.confirm_secureTextEntry,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />
      <View style={styles.header}>
        <View style={{ alignItems: "center" }}>
          <Image
            source={require("../assets/QG-logo.png")}
            style={{ height: 150, width: 150, top: 20 }}
          />
        </View>
        <Text style={styles.text_header}>Register Now!</Text>
      </View>
      <Animatable.View animation="fadeInUpBig" style={styles.footer}>
        <ScrollView>
          <View style={styles.action}>
            <FontAwesome name="user-o" color={Colors.text} size={20} />
            <TextInput
              placeholder="Your First Name"
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(val) => textInputChange(val, "first_name")}
            />
            {signUpData.check_textInputChange ? (
              <Animatable.View animation="bounceIn">
                <Feather name="check-circle" color="green" size={20} />
              </Animatable.View>
            ) : null}
          </View>

          <View style={styles.action}>
            <FontAwesome name="user-o" color={Colors.text} size={20} />
            <TextInput
              placeholder="Your Last Name"
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(val) => textInputChange(val, "last_name")}
            />
          </View>

          <View style={styles.action}>
            <FontAwesome name="envelope-o" color={Colors.text} size={20} />
            <TextInput
              placeholder="Your Email"
              keyboardType="email-address"
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(val) => textInputChange(val, "email")}
            />
          </View>

          <View style={styles.action}>
            <Feather name="lock" color={Colors.text} size={20} />
            <TextInput
              placeholder="Your Password"
              secureTextEntry={signUpData.secureTextEntry ? true : false}
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(val) => handlePasswordChange(val)}
            />
            <TouchableOpacity onPress={updateSecureTextEntry}>
              {signUpData.secureTextEntry ? (
                <Feather name="eye-off" color="grey" size={20} />
              ) : (
                <Feather name="eye" color="grey" size={20} />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.action}>
            <Feather name="lock" color={Colors.text} size={20} />
            <TextInput
              placeholder="Confirm Your Password"
              secureTextEntry={
                signUpData.confirm_secureTextEntry ? true : false
              }
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(val) => handleConfirmPasswordChange(val)}
            />
            <TouchableOpacity onPress={updateConfirmSecureTextEntry}>
              {signUpData.confirm_secureTextEntry ? (
                <Feather name="eye-off" color="grey" size={20} />
              ) : (
                <Feather name="eye" color="grey" size={20} />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.textPrivate}>
            <Text style={styles.color_textPrivate}>
              By signing up you agree to our
            </Text>
            <Text style={[styles.color_textPrivate, { fontWeight: "bold" }]}>
              Terms of service
            </Text>
            <Text style={styles.color_textPrivate}> and</Text>
            <Text style={[styles.color_textPrivate, { fontWeight: "bold" }]}>
              {" "}
              Privacy policy
            </Text>
          </View>
          <View style={styles.button}>
            <TouchableOpacity
              style={[styles.signIn, { backgroundColor: Colors.primary }]}
              onPress={navigateToOtpScreen}>
              <Text style={[styles.textSign, { color: "#fff" }]}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate("SignIn")}
              style={[
                styles.signIn,
                {
                  borderColor: Colors.primary,
                  borderWidth: 1,
                  marginTop: 15,
                },
              ]}>
              <Text
                style={[
                  styles.textSign,
                  {
                    color: Colors.primary,
                  },
                ]}>
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Animatable.View>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  footer: {
    flex: Platform.OS === "ios" ? 3 : 5,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  text_header: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 30,
  },
  text_footer: {
    color: Colors.primary,
    fontSize: 18,
  },
  action: {
    flexDirection: "row",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
    paddingBottom: 5,
    marginVertical: 25,
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === "ios" ? 0 : -12,
    paddingLeft: 10,
    color: "black",
  },
  button: {
    alignItems: "center",
    marginTop: 50,
  },
  signIn: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  textSign: {
    fontSize: 18,
    fontWeight: "bold",
  },
  textPrivate: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
  },
  color_textPrivate: {
    color: "grey",
  },
});

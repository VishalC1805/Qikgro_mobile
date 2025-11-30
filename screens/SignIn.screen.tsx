import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  StatusBar,
  Alert,
  Image,
} from "react-native";
import * as Animatable from "react-native-animatable";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import axios from "axios";
import Feather from "react-native-vector-icons/Feather";
import { useTheme } from "react-native-paper";
import * as SecureStore from "expo-secure-store";

import Colors from "../constants/Colors";
import { API_HOSTNAME } from "@env";
// import { API_HOSTNAME } from "react-native-dotenv";

interface Token {
  access_token: string;
  expiresIn: string;
}

interface ProfilePicture {
  id: number;
  img_name: string;
  is_active: boolean;
}

interface User {
  id: number;
  first_name: string;
  last_name: string | null;
  role: string;
  profile_picture: ProfilePicture;
}

export interface UserData {
  token: Token;
  user: User;
}

const SignInScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
    check_textInputChange: false,
    secureTextEntry: true,
    isValidEmail: true,
    isValidPassword: true,
  });

  const [checkUser, setCheckUser] = useState<boolean>(false);

  const { colors } = useTheme();

  const textInputChange = (val: string) => {
    setData({
      ...data,
      email: val,
    });
  };

  const handlePasswordChange = (val: string) => {
    if (val.trim().length >= 6) {
      setData({
        ...data,
        password: val,
        isValidPassword: true,
      });
    } else {
      setData({
        ...data,
        password: val,
        isValidPassword: false,
      });
    }
  };

  const updateSecureTextEntry = () => {
    setData({
      ...data,
      secureTextEntry: !data.secureTextEntry,
    });
  };

  const saveUserData = async (userData: UserData): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(userData);
      await SecureStore.setItemAsync("userData", jsonValue);
    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };

  const loginHandle = async (email: string, password: string) => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setData({
        ...data,
        isValidEmail: true,
      });
    } else {
      setData({
        ...data,
        isValidEmail: false,
      });
    }
    try {
      const loginAPi = `${API_HOSTNAME}/users/login`;
      const { data } = await axios.post(loginAPi, { email, password });

      await saveUserData(data);
      setCheckUser(!checkUser);
    } catch (error: any) {
      console.log("error", error.message);
    }
  };

  const getUserData = async (): Promise<UserData | null> => {
    try {
      const jsonValue = await SecureStore.getItemAsync("userData");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error retrieving user data:", error);
      return null;
    }
  };

  useEffect(() => {
    const findLoginUser = async () => {
      const userData = await getUserData();
      if (userData) {
        navigation.navigate("home");
      }
    };
    findLoginUser();
  }, [checkUser]);
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />

      <View style={styles.header}>
        <View style={{ alignItems: "center" }}>
          <Image
            source={require("../assets/QG-logo.png")}
            style={{ height: 150, width: 150 }}
          />
        </View>

        <Text style={styles.text_header}>Welcome!</Text>
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
          },
        ]}>
        <View style={styles.action}>
          <FontAwesome name="user-o" color={Colors.text} size={20} />
          <TextInput
            placeholder="Your Email"
            placeholderTextColor="#666666"
            keyboardType="email-address"
            style={[styles.textInput]}
            autoCapitalize="none"
            onChangeText={(val) => textInputChange(val)}
          />
          {data.check_textInputChange ? (
            <Animatable.View animation="bounceIn">
              <Feather
                name={data.isValidEmail ? "check-circle" : "x-circle"}
                color={data.isValidEmail ? "green" : "red"}
                size={20}
              />
            </Animatable.View>
          ) : null}
        </View>
        {data.isValidEmail ? null : (
          <Animatable.View animation="fadeInLeft" duration={500}>
            <Text style={styles.errorMsg}>Enter Email correctly!</Text>
          </Animatable.View>
        )}

        <View style={styles.action}>
          <Feather name="lock" color={Colors.text} size={20} />
          <TextInput
            placeholder="Your Password"
            placeholderTextColor="#666666"
            secureTextEntry={data.secureTextEntry}
            style={[styles.textInput]}
            autoCapitalize="none"
            onChangeText={(val) => handlePasswordChange(val)}
          />
          <TouchableOpacity onPress={updateSecureTextEntry}>
            {data.secureTextEntry ? (
              <Feather name="eye-off" color="grey" size={20} />
            ) : (
              <Feather name="eye" color="grey" size={20} />
            )}
          </TouchableOpacity>
        </View>
        {data.isValidPassword ? null : (
          <Animatable.View animation="fadeInLeft" duration={500}>
            <Text style={styles.errorMsg}>
              Password must be 8 characters long.
            </Text>
          </Animatable.View>
        )}

        <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
          <Text style={{ color: Colors.primary, marginTop: 5 }}>
            Forgot password?
          </Text>
        </TouchableOpacity>
        <View style={styles.button}>
          <TouchableOpacity
            style={[styles.signIn, { backgroundColor: Colors.primary }]}
            onPress={() => {
              loginHandle(data.email, data.password);
            }}>
            <Text style={[styles.textSign, { color: "#fff" }]}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("SignUp")}
            style={[
              styles.signIn,
              {
                borderColor: Colors.primary,
                borderWidth: 1,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.textSign, { color: Colors.primary }]}>
              Sign Up
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("home")}
            style={[
              styles.signIn,
              {
                borderColor: Colors.primary,
                borderWidth: 1,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.textSign, { color: Colors.primary }]}>
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("enterMobileNumber")}
            style={[
              styles.signIn,
              {
                borderColor: Colors.primary,
                borderWidth: 1,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.textSign, { color: Colors.primary }]}>
              Reset Mobile
            </Text>
          </TouchableOpacity>
        </View>
      </Animatable.View>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  footer: {
    flex: 3,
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
    color: "#05375a",
    fontSize: 18,
  },
  action: {
    flexDirection: "row",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
    paddingBottom: 5,
    marginVertical: 30,
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === "ios" ? 0 : -12,
    paddingLeft: 10,
    color: "#05375a",
  },
  errorMsg: {
    color: "#FF0000",
    fontSize: 14,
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
});

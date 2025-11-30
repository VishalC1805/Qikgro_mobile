import {
  AntDesign,
  Entypo,
  Ionicons,
} from "@expo/vector-icons";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from "react-native";
import Toast from "react-native-toast-message";

interface FormData {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
  showPassword: boolean;
}

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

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

const ResetPassword: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [formData, setFormData] = useState<FormData>({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    showPassword: false,
  });

  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>({
    oldPassword: false,
    newPassword: false,
    confirmNewPassword: false,
  });

  const handleChange = (name: keyof FormData, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const togglePasswordVisibility = (field: keyof FormData) => {
    setShowPassword(prevState => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const submitBtnPressed = () => {
    if (
      !formData.oldPassword.trim() ||
      !formData.newPassword.trim() ||
      !formData.confirmNewPassword.trim() ||
      formData.newPassword !== formData.confirmNewPassword ||
      formData.newPassword.length < 6 ||
      formData.confirmNewPassword.length < 6 ||
      (!/\d/.test(formData.newPassword) &&
        !/[a-zA-Z]/.test(formData.newPassword))
    ) {
      let errorMessage = "";
      if (!formData.oldPassword.trim()) {
        errorMessage = "Please enter your OLD PASSWORD.";
      } else if (!formData.newPassword.trim()) {
        errorMessage = "Please enter your NEW PASSWORD.";
      } else if (!formData.confirmNewPassword.trim()) {
        errorMessage = "Please confirm your NEW PASSWORD.";
      } else if (
        formData.newPassword.length < 6 &&
        formData.confirmNewPassword.length < 6
      ) {
        errorMessage = "Password must be at least 6 characters long.";
      } else if (!/\d/.test(formData.newPassword)) {
        errorMessage = "Add at least 1 number in your password for safety.";
      } else if (!/[a-zA-Z]/.test(formData.newPassword)) {
        errorMessage = "Add alphabets in your password for safety.";
      } else if (formData.newPassword !== formData.confirmNewPassword) {
        errorMessage = "Passwords do not match. Please try again.";
      }
      showToast("error", "Error!", errorMessage);
      return;
    }
    navigation.navigate("otpScreen");
    showToast("success", "Success!", "Password changed successfully!✅");
  };

  const backBtnPressed = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}
      ><AntDesign name="arrowleft" size={26} color="#4267B2" /></TouchableOpacity>
      <View style={styles.mainContentView}>
        <View>
          <Image
            source={require("../../assets/resetPassword.jpg")}
            style={styles.forgotPasswordImage}
          />
        </View>
        <Text style={styles.mainHeadingText}>Reset Password</Text>
        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 10,
          }}
        >
          <Ionicons
            name="key"
            size={20}
            color="#4267B2"
            style={styles.lockIcon}
          />

          <TextInput
            style={styles.input}
            onChangeText={(text) => handleChange("oldPassword", text)}
            value={formData.oldPassword}
            placeholder="Old Password"
            secureTextEntry={!showPassword.oldPassword}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility('oldPassword')}
            style={styles.eyeIcon}
          >
            <Entypo
              name={showPassword.oldPassword ? "eye" : "eye-with-line"}
              size={20}
              color="#4267B2"
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 20,
          }}
        >
          <TextInput
            style={styles.input}
            onChangeText={(text) => handleChange("newPassword", text)}
            value={formData.newPassword}
            placeholder="New Password"
            secureTextEntry={!showPassword.newPassword}
          />
          <Ionicons
            name="key"
            size={20}
            color="#4267B2"
            style={styles.lockIcon}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility('newPassword')}
            style={styles.eyeIcon}
          >
            <Entypo
              name={showPassword.newPassword ? "eye" : "eye-with-line"}
              size={20}
              color="#4267B2"
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 20,
          }}
        >
          <TextInput
            style={styles.input}
            onChangeText={(text) => handleChange("confirmNewPassword", text)}
            value={formData.confirmNewPassword}
            placeholder="Confirm New Password"
            secureTextEntry={!showPassword.confirmNewPassword}
          />
          <Ionicons
            name="key"
            size={20}
            color="#4267B2"
            style={styles.lockIcon}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility('confirmNewPassword')}
            style={styles.eyeIcon}
          >
            <Entypo
              name={showPassword.confirmNewPassword ? "eye" : "eye-with-line"}
              size={20}
              color="#4267B2"
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={submitBtnPressed}
        >
          <Text style={styles.btnText}>Confirm</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPasswordBtn} onPress={() => {navigation.navigate('ForgotPassword')}}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ResetPassword;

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
    width: 350,
    height: 250,
  },
  forgotPasswordBtn: {
    marginTop: 17,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: "#4267B2",
    fontWeight: "400",
  },
  eyeIcon: {
    position: "absolute",
    right: 60,
  },
});

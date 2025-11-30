import { Fontisto } from "@expo/vector-icons";
import React, { useState, useMemo, ChangeEvent, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { CountryButton, CountryPicker } from "react-native-country-codes-picker";
import Toast from "react-native-toast-message";
import { AntDesign } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);



const EnterMobileNumber: React.FC<{ navigation: any }> = ({ navigation }) => {

  const [text, setText] = useState("");
  const [showingToast, setShowingToast] = useState<boolean>(false);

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

  const onChangeText = useMemo(() => {
    return (inputText: string) => {
      const numberRegex = /^[0-9]*$/;
      if (inputText === "" || numberRegex.test(inputText)) {
        setText(inputText);
        if (showingToast) {
          showToast("success", "Success!", "Valid input entered.");
          setShowingToast(false);
        }
      } else {
        if (!showingToast) {
          showToast("error", "Error!", "Only NUMBERS accepted.");
          setShowingToast(true);
        }
      }
    };
  }, [showingToast]);

  const [show, setShow] = useState(true);
  const [countryCode, setCountryCode] = useState("");

  const onSubmitForm = () => {
    if (text === "") {
      showToast("error", "Error!", "Please enter your mobile number.");
    } else if (text.length < 10) {
      showToast("error", "Error!", "Mobile number should be 10 digits.");
    } else {
      showToast(
        "success",
        "OTP Sent!",
        "OTP has been sent to your Mobile Number"
      );
      navigation.navigate("otpScreen");
    }
  };

  const backBtnPressed = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}
      >
        <AntDesign name="arrowleft" size={26} color="#4267B2" />
      </TouchableOpacity>
      <View style={styles.mainContentView}>
        <View>
          <Image
            source={require("../../assets/enterMobileNumber.jpg")}
            style={styles.forgotPasswordImage}
          />
        </View>
        <Text style={styles.mainHeadingText}>Enter Your Mobile Number</Text>
        <Text style={styles.subText}>
          We will send you the 4 digit Verification Code
        </Text>
        <View
          style={{
            width: "100%",
            alignItems: "flex-end",
            justifyContent: "center",
            marginTop: boxSize / 10,
            flexDirection: "row",
          }}
        >
          <TouchableOpacity
            style={styles.countryDropdown}
            onPress={() => setShow(true)}
          >
            <Text>{countryCode}</Text>
            <CountryPicker
              show={show}
              pickerButtonOnPress={(item) => {
                setCountryCode(item.flag + " " + item.dial_code);
                setShow(false);
              }}
              lang={"en"}
              initialState={'+91'}	
            />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            onChangeText={onChangeText}
            value={text}
            placeholder="10 Digit Mobile Number"
            placeholderTextColor="#B1B1B1"
            keyboardType="numeric"
            maxLength={10}
          />
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={onSubmitForm}>
          <Text style={styles.btnText}>Generate OTP</Text>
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
    width: "55%",
    height: 40,
    paddingHorizontal: 15,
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
    width: 250,
    height: 250,
  },
  subText: {
    fontSize: 17,
  },
  countryDropdown: {
    marginRight: 10,
    width: boxSize / 5,
    height: boxSize / 13,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: 'row',
  },
  error: {
    color: "red",
    marginLeft: 10,
  },
});

export default EnterMobileNumber;

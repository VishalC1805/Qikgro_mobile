import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import Colors from "../../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Entypo } from "@expo/vector-icons";

const EditContactDetailScreen: React.FC = () => {
  const [data, setData] = useState({
    phoneNumber: "",
    email: "",
  });

  const textInputChange = (val: string, inputField: string) => {
    setData({
      ...data,
      [inputField]: val,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.background} barStyle="dark-content" />

      <View style={styles.mainContainer}>
        <ScrollView>
          <View style={styles.action}>
            <FontAwesome
              name="phone"
              color='#4267B2'
              size={20}
              style={styles.iconStyle}
            />
            <TextInput
              placeholder="Enter your phone number"
              style={styles.textInput}
              keyboardType="phone-pad"
              onChangeText={(val) => textInputChange(val, "phoneNumber")}
              placeholderTextColor="#787575"
            />
          </View>

          <View style={styles.action}>
            <Entypo
              name="email"
              color='#4267B2'
              size={18}
              style={styles.iconStyle}
            />
            <TextInput
              placeholder="Your Email"
              placeholderTextColor="#787575"
              keyboardType="email-address"
              style={[styles.textInput]}
              autoCapitalize="none"
              onChangeText={(val) => textInputChange(val, "email")}
            />
          </View>

          <View style={styles.button}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.submit, { backgroundColor: Colors.primary }]}
              onPress={() => {
             
              }}>
              <Text style={[styles.textSubmit, { color: "#fff" }]}>Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default EditContactDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  action: {
    flexDirection: "row",
    marginTop: 10,
    paddingBottom: 5,
    marginVertical: 25,
  },
  textInput: {
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
    marginTop: 5,
    paddingBottom: 5,
    color: "black",
    flex: 1,
  },
  button: {
    alignItems: "center",
    marginTop: 30,
  },
  submit: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  textSubmit: {
    fontSize: 18,
    fontWeight: "bold",
  },
  iconStyle: {
    marginTop: 10,
    marginRight: "4%",
  },
});

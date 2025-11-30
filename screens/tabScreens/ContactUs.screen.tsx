import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Linking,
} from "react-native";
import * as Animatable from "react-native-animatable";

const ContactUsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const openMailApp = () => {
    Linking.openURL("mailto:support@qikgro.com");
  };
  const openDialer = () => {
    Linking.openURL(`tel:${"0123456789"}`);
  };

  return (
    <View style={styles.container}>
      <AntDesign
        name="arrowleft"
        size={25}
        color="#4267B2"
        style={{ marginLeft: 20 }}
        onPress={() => navigation.goBack()}
      />
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />

      <View style={styles.header}>
        <Image
          source={require("../../assets/contactUs.jpg")}
          style={{ width: 300, height: 300 }}
        />
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[
          styles.footer,
          {
            backgroundColor: "#fff",
          },
        ]}>
        <Text style={styles.mainHeadingText}>Contact Us!</Text>
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            justifyContent: "center",
          }}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.emailBox}
            onPress={openMailApp}>
            <Text style={styles.emailUsText}>Email us!</Text>
            <Image
              source={require("../../assets/emailVector.gif")}
              style={{
                width: 150,
                height: 150,
                position: "absolute",
                bottom: -3.5,
              }}
            />
          </TouchableOpacity>
          {/* <TouchableOpacity activeOpacity={0.7} style={styles.chatBox}>
            <Text style={styles.chatWithUs}>Chat With us!</Text>
            <Image source={require('../../assets/chatWithUs.png')} style={{ width: 120, height: 120, position: 'absolute', bottom: 0}} />
          </TouchableOpacity> */}
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.callBox}
          onPress={openDialer}>
          <Text style={styles.callText}>Have a call!</Text>
          <Image
            source={require("../../assets/callWithUs.png")}
            style={{
              width: 150,
              height: 150,
              position: "absolute",
              bottom: -10,
              right: 0,
            }}
          />
        </TouchableOpacity>
      </Animatable.View>
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },
  footer: {
    flex: 2,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  mainHeadingText: {
    color: "#4267B2",
    fontSize: 33,
    alignSelf: "center",
    marginBottom: 20,
    fontWeight: "500",
  },
  emailBox: {
    backgroundColor: "#cdccf8",
    padding: 10,
    alignItems: "center",
    borderRadius: 7,
    height: 190,
    flex: 0.48,
  },
  chatBox: {
    backgroundColor: "#a9e5b2",
    padding: 10,
    alignItems: "center",
    borderRadius: 7,
    height: 190,
    flex: 0.48,
  },
  callBox: {
    backgroundColor: "#fde698",
    padding: 10,
    borderRadius: 7,
    height: 250,
    flex: 0.5,
    marginTop: 15,
    flexDirection: "row",
  },
  emailUsText: {
    color: "#6361BB",
    fontSize: 25,
    fontWeight: "500",
    marginTop: 30,
  },
  chatWithUs: {
    color: "#3F8B4A",
    fontSize: 25,
    fontWeight: "500",
    marginTop: 30,
  },
  callText: {
    color: "#A79043",
    fontSize: 25,
    fontWeight: "500",
    marginLeft: 30,
    alignSelf: "center",
  },
});

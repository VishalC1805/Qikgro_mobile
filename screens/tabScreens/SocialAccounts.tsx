import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { AntDesign, Entypo } from "@expo/vector-icons";

const SocialAccounts: React.FC<{ navigation: any}> = ({ navigation }) => {

  const backBtnPressed = () => {
    navigation.goBack();
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}
      ><AntDesign name="arrowleft" size={26} color="#4267B2" /></TouchableOpacity>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />

      <View style={styles.header}>
        <View style={{ width: "100%", aspectRatio: 16 / 6 }}>
          <Image
            source={require("../../assets/logo.png")}
            style={{ flex: 1, width: undefined, height: undefined }}
            resizeMode="contain"
          />
        </View>
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[
          styles.footer,
          {
            backgroundColor: "#4267B2",
          },
        ]}
      >
        <Text style={styles.mainHeading}>Link Your Social Accounts Here</Text>
        <View style={styles.linkSocialMediaView}>
            <Image source={require('../../assets/insta_color.png')} style={{ width: 50, height: 50}} />
          <Text style={{ color: "#4267B2", fontSize: 15 }}>
            Link your Instagram here
          </Text>
          <TouchableOpacity style={styles.linkbutton}>
            <Entypo name="link" size={18} color="#fff" />
            <Text style={styles.linkButtonText}>Link</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linkSocialMediaView}>
            <Image source={require('../../assets/youtube.png')} style={{ width: 50, height: 50}} />
          <Text style={{ color: "#4267B2", fontSize: 15 }}>
            Link your YouTube here
          </Text>
          <TouchableOpacity style={styles.linkbutton}>
            <Entypo name="link" size={18} color="#fff" />
            <Text style={styles.linkButtonText}>Link</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linkSocialMediaView}>
            <Image source={require('../../assets/amazon.png')} style={{ width: 50, height: 50}} />
          <Text style={{ color: "#4267B2", fontSize: 15 }}>
            Link your Amazon here
          </Text>
          <TouchableOpacity style={styles.linkbutton}>
            <Entypo name="link" size={18} color="#fff" />
            <Text style={styles.linkButtonText}>Link</Text>
          </TouchableOpacity>
        </View>
      </Animatable.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  footer: {
    flex: 3,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  mainHeading: {
    color: "#fff",
    fontSize: 22,
    alignSelf: "center",
    marginBottom: 20,
  },
  linkButtonText: {
    color: "#fff",
    fontSize: 15,
    marginLeft: 5,
  },
  linkbutton: {
    flexDirection: "row",
    backgroundColor: "#4267B2",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  linkSocialMediaView: {
    marginBottom: 20,
    alignSelf: 'center',
    width: '90%',
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
});

export default SocialAccounts;

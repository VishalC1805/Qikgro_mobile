import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Image,
} from "react-native";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const YoutubePricingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {

  const [formData, setFormData] = useState({
    shorts: "",
    integratedVideos: "",
    dedicatedVideos: "",
  });

  const backButtonPressed = () => {
    navigation.goBack();
    setFormData({
      shorts: "",
      integratedVideos: "",
      dedicatedVideos: "",
    });
  };

  const submitbuttonPressed = () => {

    setFormData({
      shorts: "",
      integratedVideos: "",
      dedicatedVideos: "",
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.backButton} onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Pricing</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", margin: 20, gap: 20 }}>
        <View style={[styles.headingInfoTextView, { flex: 0.2 }]}>
          <Image
            source={require("../../assets/youtube.png")}
            style={{ width: boxSize / 8, height: boxSize / 8 }}
          />
        </View>
        <View style={[styles.headingInfoTextView, { flex: 0.8 }]}>
          <Text style={styles.headingInfoText}>
            Find tailored rates reflecting each influencer's expertise, ensuring
            beneficial partnerships that boost your brand's presence.
          </Text>
        </View>
      </View>
      <View style={styles.pricingFormView}>
        <View style={styles.inputFieldMasterView}>
          <View style={{ flex: 0.7 }}>
            <Text style={styles.labelText}>Shorts:</Text>
          </View>
          <View style={{ flex: 0.3 }}>
            <View style={styles.rupeesBox}>
              <Text style={{ color: "#fff" }}>₹</Text>
            </View>
            <TextInput
              placeholder="2000"
              placeholderTextColor="#B1B1B1"
              style={styles.textInputBox}
              maxLength={6}
              keyboardType="numeric"
              onChangeText={(text) => {
                // Filter out non-numeric characters
                const numericText = text.replace(/[^0-9]/g, "");
                setFormData({ ...formData, shorts: numericText });
              }}
              value={formData.shorts}
            />
          </View>
        </View>

        <View style={styles.inputFieldMasterView}>
          <View style={{ flex: 0.7 }}>
            <Text style={styles.labelText}>Integrated Videos:</Text>
          </View>
          <View style={{ flex: 0.3 }}>
            <View style={styles.rupeesBox}>
              <Text style={{ color: "#fff" }}>₹</Text>
            </View>
            <TextInput
              placeholder="2000"
              placeholderTextColor="#B1B1B1"
              style={styles.textInputBox}
              maxLength={6}
              keyboardType="numeric"
              onChangeText={(text) => {
                // Filter out non-numeric characters
                const numericText = text.replace(/[^0-9]/g, "");
                setFormData({ ...formData, integratedVideos: numericText });
              }}
              value={formData.integratedVideos}
            />
          </View>
        </View>

        <View style={styles.inputFieldMasterView}>
          <View style={{ flex: 0.7 }}>
            <Text style={styles.labelText}>Dedicated Video:</Text>
          </View>
          <View style={{ flex: 0.3 }}>
            <View style={styles.rupeesBox}>
              <Text style={{ color: "#fff" }}>₹</Text>
            </View>
            <TextInput
              placeholder="2000"
              placeholderTextColor="#B1B1B1"
              style={styles.textInputBox}
              maxLength={6}
              keyboardType="numeric"
              onChangeText={(text) => {
                // Filter out non-numeric characters
                const numericText = text.replace(/[^0-9]/g, "");
                setFormData({ ...formData, dedicatedVideos: numericText });
              }}
              value={formData.dedicatedVideos}
            />
          </View>
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.submitButton}
        onPress={submitbuttonPressed}
      >
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  )
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#EBEBEB",
    },
    navbar: {
      backgroundColor: "#4267B2",
      flexDirection: "row",
    },
    backButton: {
      flex: 0.1,
      alignItems: "center",
      justifyContent: "center",
      padding: 12,
    },
    welcomeNote: {
      flex: 0.8,
      justifyContent: "center",
      padding: 12,
    },
    welcomeText: {
      color: "#fff",
      fontSize: 18,
    },
    headingInfoTextView: {
      padding: 20,
      backgroundColor: "#fff",
      borderRadius: 5,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    headingInfoText: {
      fontSize: boxSize / 30,
      textAlign: "center",
      color: "#4267B2",
    },
    pricingFormView: {
      backgroundColor: "#fff",
      marginHorizontal: 20,
      padding: 20,
      borderRadius: 5,
    },
    inputFieldMasterView: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 20,
    },
    labelText: {
      fontSize: boxSize / 29,
      fontWeight: "500",
    },
    textInputBox: {
      borderRadius: 3,
      borderWidth: 1,
      borderColor: "#4267B2",
      paddingLeft: 40,
    },
    rupeesBox: {
      backgroundColor: "#4267B2",
      padding: 5,
      position: "absolute",
      paddingHorizontal: 10,
      borderTopLeftRadius: 3,
      borderBottomLeftRadius: 3,
    },
    submitButton: {
      backgroundColor: "#4267B2",
      margin: 20,
      padding: 15,
      borderRadius: 5,
      alignItems: "center",
      justifyContent: "center",
    },
    submitButtonText: {
      color: "#fff",
      fontSize: boxSize / 29,
    },
  });

export default YoutubePricingScreen

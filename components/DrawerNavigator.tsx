import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import {
  AntDesign,
  Entypo,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as SecureStore from "expo-secure-store";

const DrawerNavigator = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isContactsOpen, setIsContactOpen] = useState(false);

  const toggleSettingsAccordion = () => {
    setIsSettingsOpen(!isSettingsOpen);
    setIsContactOpen(false);
  };

  const toggleContactAccordion = () => {
    setIsContactOpen(!isContactsOpen);
    setIsSettingsOpen(false);
  };

  const navigation = useNavigation();

  const openPriceCalculator = () => {
    navigation.navigate("priceCalculator" as never);
  };

  const openSocialAccounts = () => {
    navigation.navigate("socialAccounts" as never);
  };

  const logOutUser = async () => {
    try {
      await SecureStore.deleteItemAsync("userData");
      navigation.navigate("SignIn" as never);
    } catch (error) {
      console.error("Error deleting userData:", error);
    }
  };

  const openMailApp = () => {
    Linking.openURL("mailto:support@qikgro.com");
  };
  const openDialer = () => {
    Linking.openURL(`tel:${"0123456789"}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logoImg}
          resizeMode="contain"
        />
      </View>
      <View>
        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={() => navigation.navigate("referEarnScreen" as never)}>
          <View style={{ flex: 0.2 }}>
            <FontAwesome name="rupee" size={24} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Refer & Earn</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={openSocialAccounts}>
          <View style={{ flex: 0.2 }}>
            <FontAwesome name="user-plus" size={22} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Social Accounts</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={() => navigation.navigate("savedAddress" as never)}>
          <View style={{ flex: 0.2 }}>
            <Entypo name="location" size={24} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Saved Address</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={() => navigation.navigate("FAQsScreen" as never)}>
          <View style={{ flex: 0.2 }}>
            <AntDesign name="questioncircle" size={22} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>FAQs</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={openPriceCalculator}>
          <View style={{ flex: 0.2 }}>
            <FontAwesome5 name="calculator" size={22} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Price Calculator</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={toggleSettingsAccordion}>
          <View style={{ flex: 0.2 }}>
            <FontAwesome name="gear" size={24} color="black" />
          </View>
          <View style={{ flex: 0.6 }}>
            <Text style={styles.drawerOptionText}>Settings</Text>
          </View>
          <View style={{ flex: 0.2 }}>
            <AntDesign
              name={isSettingsOpen ? "caretup" : "caretdown"}
              size={16}
              color="black"
            />
          </View>
        </TouchableOpacity>
        {isSettingsOpen && (
          <View>
            <TouchableOpacity
              style={styles.accordionButtonView}
              onPress={() => navigation.navigate("termsOfService" as never)}>
              <Text style={styles.accordionButtonText}>Terms of Service</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.accordionButtonView}
              onPress={() => navigation.navigate("privacyPolicy" as never)}>
              <Text style={styles.accordionButtonText}>Privacy Policy</Text>
            </TouchableOpacity>

            <View
              style={[
                styles.accordionButtonView,
                { justifyContent: "space-between" },
              ]}>
              <Text style={styles.accordionButtonText}>App Version</Text>
              <Text style={{ fontSize: 12, marginRight: 15, color: "#797979" }}>
                1.0.23
              </Text>
            </View>

            <TouchableOpacity style={styles.accordionButtonView}>
              <Text
                style={[
                  styles.accordionButtonText,
                  { color: "red", fontWeight: "500" },
                ]}>
                Delete Account
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={toggleContactAccordion}>
          <View style={{ flex: 0.2 }}>
            <MaterialCommunityIcons name="headphones" size={24} color="black" />
          </View>
          <View style={{ flex: 0.6 }}>
            <Text style={styles.drawerOptionText}>Contact Us</Text>
          </View>
          <View style={{ flex: 0.2 }}>
            <AntDesign
              name={isContactsOpen ? "caretup" : "caretdown"}
              size={16}
              color="black"
            />
          </View>
        </TouchableOpacity>
        {isContactsOpen && (
          <View>
            <TouchableOpacity
              style={styles.accordionButtonView}
              onPress={openMailApp}>
              <View style={styles.contactUsIcons}>
                <Entypo name="email" size={18} color="black" />
              </View>
              <View style={{ flex: 0.9 }}>
                <Text style={styles.accordionButtonText}>Email</Text>
              </View>
            </TouchableOpacity>

            {/* <TouchableOpacity style={styles.accordionButtonView}>
              <View style={styles.contactUsIcons}>
                <MaterialCommunityIcons
                  name="android-messages"
                  size={20}
                  color="black"
                />
              </View>
              <View style={{ flex: 0.9 }}>
                <Text style={styles.accordionButtonText}>Chat</Text>
              </View>
            </TouchableOpacity> */}

            <TouchableOpacity
              style={styles.accordionButtonView}
              onPress={openDialer}>
              <View style={styles.contactUsIcons}>
                <FontAwesome name="phone" size={20} color="black" />
              </View>
              <View style={{ flex: 0.9 }}>
                <Text style={styles.accordionButtonText}>Call</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={() => navigation.navigate("reviewUsScreen" as never)}>
          <View style={{ flex: 0.2 }}>
            <MaterialIcons name="rate-review" size={24} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Review Us</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.drawerOptionButton}
          onPress={logOutUser}>
          <View style={{ flex: 0.2 }}>
            <Entypo name="log-out" size={24} color="black" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.drawerOptionText}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.followUsTab}>
        <View style={{ flex: 0.5, justifyContent: "center" }}>
          <Text style={styles.followUsText}>Follow Us:</Text>
        </View>
        <View style={styles.socialMediaIconView}>
          <AntDesign
            name="instagram"
            size={18}
            color="#fff"
            style={{ marginRight: 5 }}
          />
          <AntDesign
            name="facebook-square"
            size={18}
            color="#fff"
            style={{ marginRight: 5 }}
          />
          <FontAwesome6
            name="square-x-twitter"
            size={18}
            color="#fff"
            style={{ marginRight: 5 }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    width: "100%",
    aspectRatio: 16 / 6,
  },
  logoImg: {
    flex: 1,
    width: undefined,
    height: undefined,
  },
  followUsTab: {
    backgroundColor: "#4267B2",
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingVertical: 20,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  followUsText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  socialMediaIconView: {
    flex: 0.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  drawerOptionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 30,
    paddingVertical: 15,
    justifyContent: "flex-start",
  },
  drawerOptionText: {
    fontSize: 17,
  },
  accordionButtonView: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 55,
    paddingVertical: 10,
  },
  accordionButtonText: {
    fontSize: 15,
    marginLeft: 10,
  },
  contactUsIcons: {
    flex: 0.1,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default DrawerNavigator;

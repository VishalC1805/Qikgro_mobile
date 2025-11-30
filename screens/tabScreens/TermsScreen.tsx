import { AntDesign, Entypo, FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";

const TermsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const backButtonPressed = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#4267B2" />
        </TouchableOpacity>
        <Text style={styles.headingText}>Terms</Text>
        <TouchableOpacity activeOpacity={0.9}>
          <Text style={styles.termsButtonText}>Terms</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.mainContentView}>
        <View style={{ flexDirection: "row", marginBottom: 30 }}>
          <View style={{ flex: 0.2}}>
            <FontAwesome6
              name="money-bill-transfer"
              size={40}
              color="#4267B2"
            />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.termsMasterText}>Share Your Referral Code</Text>
            <Text style={styles.termsSubText}>
              Your friends got 20% off with your code.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 30 }}>
          <View style={{ flex: 0.2}}>
            <FontAwesome5 name="coins" size={40} color="#4267B2" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.termsMasterText}>Earn points rewards</Text>
            <Text style={styles.termsSubText}>
              You get 20% of subscription free upto ₹300 as cash rewards in a
              month.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 30 }}>
          <View style={{ flex: 0.2}}>
            <FontAwesome name="credit-card-alt" size={35} color="#4267B2" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.termsMasterText}>
              Get points in your account
            </Text>
            <Text style={styles.termsSubText}>
              We send all your cash rewards to your bank once every two months.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 30 }}>
          <View style={{ flex: 0.2}}>
            <Entypo name="email" size={40} color="#4267B2" />
          </View>
          <View style={{ flex: 0.8 }}>
            <Text style={styles.termsMasterText}>Claim points on website</Text>
            <Text style={styles.termsSubText}>
              We send all your cash rewards to your bank once every two months.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 30,
    alignItems: "center",
  },
  headingText: {
    fontSize: 20,
    fontWeight: "500",
  },
  termsButtonText: {
    color: "transparent",
    fontSize: 15,
    fontWeight: "500",
  },
  mainContentView: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  termsMasterText: {
    fontSize: 19,
    fontWeight: "500",
  },
  termsSubText: {
    fontSize: 16,
    marginTop: 5,
    color: "#787575",
  },
});

export default TermsScreen;

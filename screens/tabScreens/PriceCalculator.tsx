import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const PriceCalculator = () => {

  const navigation = useNavigation();

  const [selectedPlatform, setSelectedPlatform] = useState("Instagram");

  const handlePlatformSelect = (platform: React.SetStateAction<string>) => {
    setSelectedPlatform(platform);
  };

  const [count, setCount] = useState("");
  const [timeTaken, setTimeTaken] = useState("");
  const [totalFollowers, setTotalFollowers] = useState("");

  const handleInputChange = (value: string) => {
    if (/^\d+$/.test(value) || value === "") {
      setCount(value);
    }
  };

  const handleTotalTimeChange = (value: string) => {
    if (/^\d+$/.test(value) || value === "") {
      setTimeTaken(value);
    }
  };

  const handleTotalFollowersChange = (value: string) => {
    if (/^\d+$/.test(value) || value === "") {
      setTotalFollowers(value);
    }
  };

  return (
    <View>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="arrowleft" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Price Calculator</Text>
        </View>
      </View>
      <View style={styles.estimatedCostView}>
        <Text style={styles.estimatedCostHeading}>Estimated Price</Text>
        <Text style={styles.estimatedCost}>₹100</Text>
      </View>
      <ScrollView style={styles.priceCalculatorMainView}>
        <View style={styles.choosePlatformBox}>
          <Text style={{ fontSize: 18, fontWeight: "500" }}>
            Choose Platform
          </Text>
          <Text style={{ fontSize: 13 }}>
            Choose Influencer Platform for Your Campaign
          </Text>
          <View>
            <View style={styles.socialMediaPlatformSelectorView}>
              <TouchableOpacity
              activeOpacity={0.9}
                style={[
                  styles.selectorButton,
                  selectedPlatform === "Instagram" && {
                    backgroundColor: "#fff",
                  },
                ]}
                onPress={() => handlePlatformSelect("Instagram")}
              >
                <Image
                  source={require("../../assets/insta_color.png")}
                  style={{ width: 20, height: 20, marginRight: 10 }}
                />
                <Text style={{ fontSize: 15 }}>Instagram</Text>
              </TouchableOpacity>

              <TouchableOpacity
              activeOpacity={0.9}
                style={[
                  styles.selectorButton,
                  selectedPlatform === "YouTube" && { backgroundColor: "#fff" },
                ]}
                onPress={() => handlePlatformSelect("YouTube")}
              >
                <Image
                  source={require("../../assets/youtube.png")}
                  style={{ width: 20, height: 20, marginRight: 10 }}
                />
                <Text style={{ fontSize: 15 }}>YouTube</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={[styles.choosePlatformBox, { marginTop: 15 }]}>
          <Text style={{ fontSize: 18, fontWeight: "500" }}>
            Total {selectedPlatform === "Instagram" ? "Followers" : "Subscribers"}
          </Text>
          <Text style={{ fontSize: 13 }}>Your total {selectedPlatform === "Instagram" ? "followers" : "subscribers"}</Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 15,
            }}
          >
            <TextInput
              style={styles.input}
              value={totalFollowers}
              onChangeText={handleTotalFollowersChange}
              keyboardType="numeric"
              maxLength={9} // Maximum number of characters allowed
              placeholder="Ex: 2500000"
            />
          </View>
        </View>

        <View style={[styles.choosePlatformBox, { marginTop: 15 }]}>
          <Text style={{ fontSize: 18, fontWeight: "500" }}>
            Engagement Percentage
          </Text>
          <Text style={{ fontSize: 13 }}>
            Please enter your Engagement Percentage
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 15,
            }}
          >
            <TextInput
              style={styles.input}
              value={count}
              onChangeText={handleInputChange}
              keyboardType="numeric"
              maxLength={3} // Maximum number of characters allowed
              placeholder="0 - 100"
            />
          </View>
        </View>

        <View style={[styles.choosePlatformBox, { marginTop: 15 }]}>
          <Text style={{ fontSize: 18, fontWeight: "500" }}>Total Time</Text>
          <Text style={{ fontSize: 13 }}>Hours taken to create post</Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 15,
            }}
          >
            <TextInput
              style={styles.input}
              value={timeTaken}
              onChangeText={handleTotalTimeChange}
              keyboardType="numeric"
              maxLength={2} // Maximum number of characters allowed
              placeholder="Ex: 5"
            />
          </View>
        </View>
        <TouchableOpacity activeOpacity={0.7} style={styles.calculateButton}>
          <Text style={{ color: "#fff", fontSize: 15 }}>Calculate</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={{ fontSize: 15, alignSelf: "center", marginTop: 15 }}>
            Reset
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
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
  notificationBellSection: {
    flex: 0.1,
    padding: 12,
    justifyContent: "center",
  },
  welcomeText: {
    color: "#fff",
    fontSize: 18,
  },
  estimatedCostView: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.2)",
  },
  estimatedCostHeading: {
    fontSize: 25,
    fontWeight: "400",
  },
  estimatedCost: {
    fontSize: 40,
    marginTop: 10,
  },
  totalDeliverablesText: {
    fontSize: 20,
    fontWeight: "400",
    marginTop: 10,
  },
  deliverablesCalculationView: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 10,
  },
  caluclationText: {
    fontSize: 16,
  },
  priceCalculatorMainView: {
    backgroundColor: "#EBEBEB",
    padding: 15,
  },
  choosePlatformBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 5,
  },
  minusButton: {
    backgroundColor: "#4267B2",
    width: 50,
    padding: 6,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  influencerCountnumSection: {
    borderWidth: 1,
    marginHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    borderRadius: 5,
    borderColor: "#4267B2",
  },
  plusButton: {
    backgroundColor: "#4267B2",
    width: 50,
    padding: 6,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 5,
    marginHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  calculateButton: {
    backgroundColor: "#4267B2",
    marginTop: 15,
    padding: 15,
    alignItems: "center",
    borderRadius: 5,
    width: "70%",
    alignSelf: "center",
  },
  resetButton: {
    backgroundColor: "#FDC100",
    marginTop: 15,
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
    width: "40%",
    alignSelf: "center",
  },
  socialMediaPlatformSelectorView: {
    backgroundColor: "#E5E5E5",
    padding: 7,
    marginTop: 10,
    borderRadius: 5,
    flexDirection: "row",
  },
  selectorButton: {
    padding: 10,
    borderRadius: 5,
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
});

export default PriceCalculator;

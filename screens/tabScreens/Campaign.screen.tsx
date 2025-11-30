import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  StatusBar,
} from "react-native";
import React, { useEffect, useState } from "react";
import { AntDesign, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import CampaignPlatformTiles from "../../components/CampaignPlatformTiles";
import CampaignCardComponent from "../../components/CampaignCardComponent";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import CampaignStatusTile from "../../components/CampaignStatusTile";
import { UserData } from "../SignIn.screen";
import * as SecureStore from "expo-secure-store";
import axios from "axios";
import { API_HOSTNAME } from "@env";
import { campaignsInterface } from "./Explores.screen";
import AllCampaigns from "./campaignTab/allCampaign.screen";
import MyCampaigns from "./campaignTab/myCampaigns.screen";

type AntDesignIconName = keyof typeof AntDesign.glyphMap;

const CampaignScreen = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const offset = new Animated.Value(0);

  const onChangeText = (inputText: React.SetStateAction<string>) => {
    setText(inputText);
  };

  const handleToggle = (newIndex: number) => {
    Animated.timing(offset, {
      toValue: newIndex,
      duration: 1300,
      useNativeDriver: true,
    }).start();
    setIndex(newIndex);
  };

  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.hamburgerIcon} onPress={openDrawer}>
          <MaterialIcons name="menu" size={32} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <TextInput
            style={styles.input}
            onChangeText={onChangeText}
            value={text}
            placeholder="Search"
            placeholderTextColor="#fff"
          />
          <AntDesign
            name="search1"
            size={20}
            color="#fff"
            style={styles.searchIcon}
          />
        </View>
        <TouchableOpacity style={styles.notificationBellSection}>
          <FontAwesome name="bell" size={24} color="#fdc100" />
        </TouchableOpacity>
      </View>

      <View style={styles.campaignMainDiv}>
        <TouchableOpacity
          style={[styles.tab, index === 0 && styles.activeTab]}
          onPress={() => handleToggle(0)}>
          <Text
            style={[styles.campaignViewText, index === 0 && styles.activeText]}>
            All Campaigns
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, index === 1 && styles.activeTab]}
          onPress={() => handleToggle(1)}>
          <Text
            style={[styles.campaignViewText, index === 1 && styles.activeText]}>
            My Campaigns
          </Text>
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.pages,
          { transform: [{ translateX: Animated.multiply(offset, -1) }] },
        ]}>
        {index === 0 && (
          <View>
            <AllCampaigns />
          </View>
        )}
        {index === 1 && <MyCampaigns />}
      </Animated.View>
    </View>
  );
};

export default CampaignScreen;

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#4267B2",
    flexDirection: "row",
    alignItems: "center",
  },
  hamburgerIcon: {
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
  input: {
    height: 40,
    width: "100%",
    color: "#fff",
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#fff",
  },
  searchIcon: {
    position: "absolute",
    top: 20,
    right: 20,
  },
  campaignMainDiv: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  tab: {
    padding: 15,
    flex: 0.5,
    alignItems: "center",
  },
  campaignViewText: {
    color: "#4267B2",
    fontSize: 17,
    fontWeight: "500",
  },
  activeText: {
    borderBottomColor: "#4267B2",
    fontWeight: "bold",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#fdc100",
  },
  pages: {
    flexDirection: "row",
  },
});

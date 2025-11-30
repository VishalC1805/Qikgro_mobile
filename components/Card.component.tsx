import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import IconLabel from "./IconLabel";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { SocialMediaIcons } from "../model/SocialMedia";
import { useNavigation } from "@react-navigation/native";

interface CampaignData {
  campaign_name: string;
  platform: string;
  compensation_type: string;
  niche: string;
  campaign_image: string;
  lastDayToApplyCampaign: string;
  number_of_influencer: string;
}

interface CampaignCardProps {
  campaignData: CampaignData;
  navigation: any;
}

const CampaignCard: React.FC<CampaignCardProps> = ({
  campaignData,
  navigation,
}) => {
  const iconColor = "#6c5ce7";
  const getFormattedDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleCampaignDetail = () => {
    navigation.navigate("CampaignDetailScreen", { campaignData: campaignData });
  };

  return (
    <TouchableOpacity activeOpacity={0.6} onPress={handleCampaignDetail}>
      <View style={styles.container}>
        <View style={styles.cardContainer}>
          <Image
            style={styles.imageStyle}
            source={{ uri: campaignData.campaign_image }}
          />
          <LinearGradient
            colors={["transparent", "#000000", "#000000"]}
            style={styles.infoStyle}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}>
              <Text style={styles.titleStyle}>
                {campaignData.campaign_name}
              </Text>
              {campaignData.compensation_type === "Paid" ? (
                <FontAwesome
                  name="rupee"
                  color={Colors.ri_orange}
                  size={20}
                  style={{ marginLeft: "auto", marginRight: 4 }}
                />
              ) : (
                <Image
                  source={require("../assets/shoppingBag.png")}
                  style={{
                    height: 20,
                    width: 20,
                    marginRight: 0,
                    marginLeft: "auto",
                  }}
                />
              )}
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}>
              <Text style={styles.categoryStyle}>{campaignData.niche}</Text>

              {campaignData.platform === "Youtube" ? (
                <Image
                  source={{
                    uri: SocialMediaIcons.youtube,
                  }}
                  style={{
                    height: 18,
                    width: 18,
                    marginRight: 0,
                    marginLeft: "auto",
                  }}
                />
              ) : (
                <Image
                  source={{
                    uri: SocialMediaIcons.instagram,
                  }}
                  style={{
                    height: 18,
                    width: 18,

                    marginLeft: "auto",
                  }}
                />
              )}
            </View>

            <View style={styles.iconLabelStyle}>
              <IconLabel
                name="ios-person"
                label={campaignData.number_of_influencer}
                color={iconColor}
              />

              <IconLabel
                name="ios-calendar"
                label={getFormattedDate(campaignData.lastDayToApplyCampaign)}
                color={iconColor}
              />
            </View>
          </LinearGradient>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const deviceWidth = Math.round(Dimensions.get("window").width);
const offset = 40;
const radius = 10;

const styles = StyleSheet.create({
  container: {
    width: "auto",
    alignItems: "center",
    marginTop: 25,
    marginHorizontal: 5,
  },
  cardContainer: {
    width: deviceWidth - offset,
    height: 300,
    borderRadius: radius,
    overflow: "hidden",
  },
  imageStyle: {
    height: "100%",
    width: deviceWidth - offset,
    borderTopLeftRadius: radius,
    borderTopRightRadius: radius,
    alignContent: "center",
    alignSelf: "center",
  },
  titleStyle: {
    fontSize: 20,
    fontWeight: "800",
    color: "white",
  },
  categoryStyle: {
    fontWeight: "400",
    color: Colors.ri_orange,
  },
  infoStyle: {
    position: "absolute",
    bottom: 0,
    padding: 10,
    // backgroundColor: "black",
    width: "100%",
    zIndex: 1,
    height: 100,
  },
  iconLabelStyle: {
    flexDirection: "row",
    marginTop: 10,
  },
});

export default CampaignCard;

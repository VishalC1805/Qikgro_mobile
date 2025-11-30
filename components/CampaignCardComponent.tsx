import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  TouchableOpacity,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CampaignDetailScreenNavigationProp } from "../App";
import { allCampaignInterface } from "../screens/tabScreens/campaignTab/allCampaign.screen";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

interface campaignCardProps {
  campaignData: allCampaignInterface;
}

const CampaignCardComponent: React.FC<campaignCardProps> = ({
  campaignData,
}) => {
  const navigation = useNavigation<CampaignDetailScreenNavigationProp>();

  const id = campaignData.id;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={() => navigation.navigate("CampaignDetailScreen", { id })}>
      <View style={styles.campaignCard}>
        <ImageBackground
          source={
            campaignData.campaign_picture
              ? { uri: campaignData.campaign_picture.img_url }
              : require("../assets/QG-logo1.png")
          }
          resizeMode="contain"
          style={styles.campaignBannerImage}>
          <View style={styles.campaignStatusView}>
            <View style={styles.campaignStatusTile}>
              <View
                style={[
                  styles.campaignLiveStatusCircle,
                  {
                    backgroundColor:
                      campaignData.status === "Active" ? "#0ec60e" : "#DB6261",
                  },
                ]}></View>
              <Text style={styles.campaignLiveStatusText}>
                {campaignData.status.charAt(0).toUpperCase() +
                  campaignData.status.slice(1)}
              </Text>
            </View>
          </View>
          <View style={styles.campaignDetailsView}>
            <View style={styles.campaignInformation}>
              <View>
                <Text style={styles.campaignNameText}>
                  {campaignData.campaign_name}
                </Text>
                <Text style={styles.campaignBrandNicheText}>
                  {campaignData.niches_category.niche_name}
                </Text>
                <View style={{ flexDirection: "row", marginLeft: 20 }}>
                  {campaignData.number_of_influencer &&
                    campaignData.number_of_influencer.influencer_count_title.trim() !==
                      "" && (
                      <View
                        style={{ flexDirection: "row", alignItems: "center" }}>
                        <FontAwesome5 name="users" size={13} color="#fff" />
                        <Text style={styles.campaignInfluencerDetailsText}>
                          {
                            campaignData.number_of_influencer
                              .influencer_count_title
                          }
                        </Text>
                      </View>
                    )}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginLeft:
                        campaignData.number_of_influencer.influencer_count_title.trim() !==
                        ""
                          ? 10
                          : 0,
                    }}>
                    <FontAwesome5 name="calendar-alt" size={13} color="#fff" />
                    <Text style={styles.campaignInfluencerDetailsText}>
                      {
                        campaignData.campaign_event_dates
                          .approve_influencer_last_date
                      }
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.campaignPlatformInformation}>
              <View style={styles.campaignTypeView}>
                {campaignData.platform === "instagram" ? (
                  <Image
                    source={require("../assets/insta_color.png")}
                    style={styles.campaignPlatformIcon}
                  />
                ) : (
                  <Image
                    source={require("../assets/youtube.png")}
                    style={styles.campaignPlatformIcon}
                  />
                )}
              </View>
              <View style={styles.campaignTypeView}>
                <FontAwesome5
                  name={
                    campaignData.compensation_type.toLocaleLowerCase() ===
                    "paid"
                      ? "rupee-sign"
                      : "shopping-bag"
                  }
                  size={boxSize / 38}
                  color="#4267B2"
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  campaignCard: {
    width: "100%",
    height: boxSize / 1.5,
    borderRadius: 8,
    overflow: "hidden",
  },
  campaignBannerImage: {
    flex: 1,
  },
  campaignStatusView: {
    justifyContent: "flex-end",
    flexDirection: "row",
  },
  campaignStatusTile: {
    backgroundColor: "#fff",
    top: 10,
    right: 10,
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  campaignLiveStatusCircle: {
    width: 10,
    height: 10,
    borderRadius: 20,
  },
  campaignLiveStatusText: {
    fontSize: 12,
    marginLeft: 5,
  },
  campaignDetailsView: {
    width: "100%",
    height: 90,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
  },
  campaignInformation: {
    flex: 0.8,
    justifyContent: "center",
  },
  campaignPlatformInformation: {
    flex: 0.2,
    alignItems: "center",
    justifyContent: "space-between",
  },
  campaignNameText: {
    color: "#fff",
    fontSize: 18,
    marginLeft: 20,
  },
  campaignBrandNicheText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 20,
  },
  campaignInfluencerDetailsText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 8,
  },
  campaignDateText: {
    color: "#fff",
    fontSize: 12,
  },
  campaignTypeView: {
    width: boxSize / 15,
    height: boxSize / 15,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 3,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  campaignPlatformIcon: {
    width: boxSize / 25,
    height: boxSize / 25,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});

export default CampaignCardComponent;

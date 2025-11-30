import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  FlatList,
} from "react-native";
import { CampaignDetailScreenNavigationProp } from "../App";
import { campaignsInterface } from "../screens/tabScreens/Explores.screen";
import { FontAwesome5 } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
interface SmallBusinessTileInterface {
  campaign: campaignsInterface;
}
const SmallBusinessTile: React.FC<SmallBusinessTileInterface> = ({
  campaign,
}) => {
  const navigation = useNavigation<CampaignDetailScreenNavigationProp>();
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 13,
      }}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() =>
          navigation.navigate("CampaignDetailScreen", { id: campaign.id })
        }>
        <View style={styles.container}>
          <ImageBackground
            source={
              campaign.campaign_picture
                ? { uri: campaign.campaign_picture.img_url } // Remote URL (object with uri)
                : require("../assets/QG-logo1.png") // Local image
            }
            style={styles.sliderTileImage}>
            <View style={styles.campaignDetailsView}>
              <View style={{ flexDirection: "row" }}>
                <View>
                  <Text style={styles.campaignBrandName}>
                    {campaign.marketer.brand_details.brand_name}
                  </Text>
                  <Text style={styles.campaignBrandNiche}>
                    {campaign.niches_category.niche_name}
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: "row" }}>
                <View style={styles.campaignTypeCircle}>
                  <FontAwesome5
                    name={
                      campaign.compensation_type.toLocaleLowerCase() === "paid"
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
    </View>
  );
};

export default SmallBusinessTile;

const styles = StyleSheet.create({
  container: {
    width: boxSize / 3.4,
    height: boxSize / 3.4,
  },
  sliderTileImage: {
    flex: 1,
    borderWidth: 0.5,
    resizeMode: "cover",
    borderRadius: 4,
    overflow: "hidden",
  },
  campaignDetailsView: {
    width: boxSize / 3.4,
    height: 50,
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  campaignBrandName: {
    color: "#fff",
    fontSize: 13,
  },
  campaignBrandNiche: {
    color: "#fff",
    fontSize: 9,
  },
  campaignTypeCircle: {
    width: boxSize / 30,
    height: boxSize / 30,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  socialMediaIcon: {
    width: boxSize / 50,
    height: boxSize / 50,
  },
});

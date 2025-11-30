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
import { campaignsInterface } from "../screens/tabScreens/Explores.screen";
import { useNavigation } from "@react-navigation/native";
import { CampaignDetailScreenNavigationProp } from "../App";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
interface CuratedCollabInterface {
  campaign: campaignsInterface;
}
const CuratedCollabTile: React.FC<CuratedCollabInterface> = ({ campaign }) => {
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
            style={styles.sliderTileImage}></ImageBackground>
          <Text style={styles.campaignName}>
            {campaign.campaign_name.length > 20
              ? `${campaign.campaign_name.slice(0, 35)}...`
              : campaign.campaign_name}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default CuratedCollabTile;

const styles = StyleSheet.create({
  container: {
    width: boxSize / 2.15,
    height: boxSize / 3,
    borderWidth: 0.2,
    borderRadius: 3,
  },
  sliderTileImage: {
    flex: 1,
    resizeMode: "contain",

    overflow: "hidden",
  },
  campaignName: {
    fontSize: 12,
    paddingHorizontal: 5,
    backgroundColor: "rgba(10, 150, 255, 0.1)",
  },
});

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { CampaignStatusDataInterface } from "../screens/tabScreens/campaignTab/myCampaigns.screen";

interface campaignStatusTileProp {
  campaignStatus: CampaignStatusDataInterface;
  handleSelectStatus: (status: string) => void;
}
const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
const CampaignStatusTile: React.FC<campaignStatusTileProp> = ({
  campaignStatus,
  handleSelectStatus,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => handleSelectStatus(campaignStatus.campaignStatus)}
        style={[
          styles.campaignPlatformButton,
          {
            backgroundColor:
              campaignStatus.selected === true ? "#FDC100" : "#4267B2",
          },
        ]}>
        <Text style={styles.campaignPlatofrmText}>
          {campaignStatus.campaignStatus}
        </Text>
        <Text style={styles.campaignPlatofrmText}>
          ({campaignStatus.campaignCount})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 5,
    justifyContent: "space-evenly",
  },
  campaignPlatformButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  campaignPlatofrmText: {
    color: "#fff",
    fontSize: 13,
    marginLeft: 5,
  },
});

export default CampaignStatusTile;

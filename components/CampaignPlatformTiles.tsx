import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { AntDesign } from "@expo/vector-icons";

interface campaignPlatformProps {
  platformName: string;
  campaignCount: number;
  platformIcon: keyof typeof AntDesign.glyphMap;
  selected: boolean;
}

const CampaignPlatformTiles: React.FC<campaignPlatformProps> = ({
  platformName,
  campaignCount,
  platformIcon,
  selected,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.campaignPlatformButton,
          { backgroundColor: selected === true ? "#FDC100" : "#4267B2" },
        ]}>
        <AntDesign name={platformIcon} size={14} color="#fff" />
        <Text style={styles.campaignPlatofrmText}>{platformName}</Text>
        <Text style={styles.campaignPlatofrmText}>({campaignCount})</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 18,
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

export default CampaignPlatformTiles;

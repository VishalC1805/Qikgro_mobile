import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import React from "react";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

interface SliderTileProps {
  text: string;
  iconName: string;
  iconSize: number;
  iconComponent: React.ComponentType<any>;
}

const SliderTile: React.FC<SliderTileProps> = ({
  text,
  iconName,
  iconSize,
  iconComponent: IconComponent,
}) => {
  return (
    <TouchableOpacity style={{ alignItems: "center" }}>
      <View style={styles.horizontalSliderTiles}>
        <IconComponent name={iconName as any} size={iconSize} color="#fff" />
      </View>
      <Text style={styles.sliderTileText}>{text}</Text>
    </TouchableOpacity>
  );
};

export default SliderTile;

const styles = StyleSheet.create({
  horizontalSliderTiles: {
    backgroundColor: "#4267B2",
    width: boxSize / 6.5,
    height: boxSize / 6.5,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
  },
  sliderTileText: {
    color: "#4267B2",
    fontSize: 11,
    textAlign: "center",
  },
});

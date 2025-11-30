import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface MaleFemaleButtonProps {
  radioButtonName: string;
  radioButtonIcon: keyof typeof MaterialCommunityIcons.glyphMap;
  radioButtonIconColor: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  isSelected: boolean;
  onPress: () => void;
}

const MaleFemaleRadioComponent: React.FC<MaleFemaleButtonProps> = ({
  radioButtonName,
  radioButtonIcon,
  backgroundColor,
  borderColor,
  textColor,
  radioButtonIconColor,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={[
        styles.container,
        {
          backgroundColor: isSelected ? backgroundColor : "#E7E5E5",
          borderColor: isSelected ? borderColor : "#787575",
        },
      ]}
      onPress={onPress}>
      <MaterialCommunityIcons
        name={radioButtonIcon}
        size={18}
        color={isSelected ? radioButtonIconColor : "#787575"}
        style={{ marginRight: 5 }}
      />
      <Text
        style={[
          styles.radioButtonText,
          { color: isSelected ? textColor : "#787575" },
        ]}>
        {radioButtonName}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: "row",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioButtonText: {
    fontSize: 16,
  },
});

export default MaleFemaleRadioComponent;

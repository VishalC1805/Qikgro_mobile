import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Icon } from "react-native-elements";

interface IconLabelProps {
  name: string;
  label: string;
  color: string;
}

const IconLabel: React.FC<IconLabelProps> = ({ name, label, color }) => {
  return (
    <View style={styles.container}>
      <Icon
        name={name}
        type="ionicon"
        size={14}
        color={color}
        style={styles.iconStyle}
      />
      <Text style={styles.labelStyle}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginRight: 10,
    alignItems: "center",
  },
  labelStyle: {
    fontSize: 12,
    color: "white",
  },
  iconStyle: {
    marginRight: 2,
  },
});

export default IconLabel;

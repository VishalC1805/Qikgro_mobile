import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";

interface MyComponentProps {
  value: string;
}

const Compensation_Type: React.FC<MyComponentProps> = ({ value }) => {
  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <FontAwesome
          name="rupee"
          size={25}
          color={value === "Paid" ? Colors.primary : Colors.gray}
        />
        <Text
          style={[
            styles.title,
            { color: value === "Paid" ? Colors.primary : Colors.gray },
          ]}>
          Paid
        </Text>
      </View>

      <View
        style={[
          styles.item,
          {
            borderLeftWidth: 0.5,
            borderColor: Colors.gray,
          },
        ]}>
        <Ionicons
          name="ios-swap-horizontal"
          size={25}
          color={value === "Barter" ? Colors.primary : Colors.gray}
        />
        <Text
          style={[
            styles.title,
            { color: value === "Barter" ? Colors.primary : Colors.gray },
          ]}>
          Barter
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderColor: Colors.gray,
    borderWidth: 1,
    borderRadius: 10,
  },
  item: {
    flex: 1,
    alignItems: "center",
    padding: 10,
  },

  title: {
    marginTop: 5,
  },
});

export default Compensation_Type;

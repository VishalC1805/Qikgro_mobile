import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

interface NotificationComponentProps {
  accountName: string;
  campaignStatus: string;
  campaignStatusText: string;
  notificationText: string;
  notificationTime: string;
  notificationReadStatus: boolean;
  imageUrl: string;
  // onPress: () => void;
}

const NotificationComponent: React.FC<NotificationComponentProps> = ({
  accountName,
  campaignStatusText,
  notificationText,
  notificationTime,
  campaignStatus,
  notificationReadStatus,
  imageUrl,
  // onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.notificationParentView}
      // onPress={onPress}
    >
      <View>
        <View style={styles.campaignBrandLogo}>
          <Image style={styles.brandLogoImage} source={{ uri: imageUrl }} />
        </View>
      </View>
      <View style={styles.notificationTextView}>
        <Text style={styles.accountNameText}>{accountName}</Text>
        <Text
          style={[
            styles.campaignStatusText,
            {
              color:
                campaignStatus === "danger" && notificationReadStatus === false
                  ? "#DB6261"
                  : campaignStatus === "success" &&
                    notificationReadStatus === false
                  ? "#52AD60"
                  : campaignStatus === "info" &&
                    notificationReadStatus === false
                  ? "#4267B2"
                  : "#B1B1B1",
            },
          ]}>
          {campaignStatusText}
        </Text>
        <Text
          style={[
            styles.campaignNotificationText,
            { color: notificationReadStatus === false ? "#000" : "#B1B1B1" },
          ]}>
          {notificationText}
        </Text>
        <Text style={styles.notificationTimeText}>{notificationTime}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationComponent;

const styles = StyleSheet.create({
  notificationParentView: {
    flexDirection: "row",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#D9D9D9",
  },
  campaignBrandLogo: {
    width: boxSize / 11,
    height: boxSize / 11,
    borderRadius: 20,
  },
  brandLogoImage: {
    width: boxSize / 11,
    height: boxSize / 11,
    borderRadius: 20,
  },
  notificationTextView: {
    paddingHorizontal: 10,
  },
  accountNameText: {
    color: "#B1B1B1",
    fontSize: 14,
  },
  campaignStatusText: {
    fontSize: 16,
    fontWeight: "500",
  },
  campaignNotificationText: {
    fontSize: 16,
  },
  notificationTimeText: {
    color: "#B1B1B1",
    fontSize: 12,
  },
});

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  StatusBar,
} from "react-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import NotificationComponent from "../../components/NotificationComponent";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import axios from "axios";
import { getUserData, UserData } from "../../utils/logindDetails.utils";
import { API_HOSTNAME } from "@env";
import { io } from "socket.io-client";
interface notificationDataInterface {
  id: number;
  is_read: boolean;
  notificationBy: string;
  created_at: string;
  notificationStatus: string;
  notificationHeading: string;
  notificationDescription: string;
  notificationFor: {
    id: number;
  };
  notificationPicture: {
    id: number;
    img_name: string;
    img_url: string;
    is_active: true;
  };
}
const notificationData = [
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Review Alert",
    notificationText:
      "Lamborghini LLC just launched a new campaign “Lamborghini Drift Hours”. Check it out.",
    notificationTime: "14 Days Ago",
    campaignStatus: "info",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Rejected",
    notificationText: "Your Campaign has been rejected by Lamborghini LLC.",
    notificationTime: "10 Hours Ago",
    campaignStatus: "danger",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Accepted",
    notificationText:
      "Your campaign request has been accepted by Lamborghini LLC. ",
    notificationTime: "18 Hours Ago",
    campaignStatus: "success",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Alert",
    notificationText:
      "Lamborghini LLC just launched a new campaign “Lamborghini Drift Hours”. Check it out.",
    notificationTime: "2 Days Ago",
    campaignStatus: "info",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Rejected",
    notificationText: "Your Campaign has been rejected by Lamborghini LLC.",
    notificationTime: "3 Days Ago",
    campaignStatus: "danger",
    notificationReadStatus: "read",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Accepted",
    notificationText:
      "Your campaign request has been accepted by Lamborghini LLC. ",
    notificationTime: "4 Days Ago",
    campaignStatus: "success",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Alert",
    notificationText:
      "Lamborghini LLC just launched a new campaign “Lamborghini Drift Hours”. Check it out.",
    notificationTime: "6 Days Ago",
    campaignStatus: "info",
    notificationReadStatus: "read",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Rejected",
    notificationText: "Your Campaign has been rejected by Lamborghini LLC.",
    notificationTime: "9 Days Ago",
    campaignStatus: "danger",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Accepted",
    notificationText:
      "Your campaign request has been accepted by Lamborghini LLC. ",
    notificationTime: "10 Days Ago",
    campaignStatus: "success",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Alert",
    notificationText:
      "Lamborghini LLC just launched a new campaign “Lamborghini Drift Hours”. Check it out.",
    notificationTime: "11 Days Ago",
    campaignStatus: "info",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Rejected",
    notificationText: "Your Campaign has been rejected by Lamborghini LLC.",
    notificationTime: "12 Days Ago",
    campaignStatus: "danger",
    notificationReadStatus: "read",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Accepted",
    notificationText:
      "Your campaign request has been accepted by Lamborghini LLC. ",
    notificationTime: "13 Days Ago",
    campaignStatus: "success",
    notificationReadStatus: "unread",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
  {
    accountName: "_lamborghini.llc_",
    campaignStatusText: "Campaign Alert",
    notificationText:
      "Lamborghini LLC just launched a new campaign “Lamborghini Drift Hours”. Check it out.",
    notificationTime: "14 Days Ago",
    campaignStatus: "info",
    notificationReadStatus: "read",
    imageUrl:
      "https://uploads.audi-mediacenter.com/system/production/media/28404/images/55eb0a5e2c5789e25ea1ff3ff521b414c3b70415/A160057_web_2880.jpg?1698223629",
  },
];

const NotificationScreen = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState<UserData | null>(null);

  const [notifications, setNotifications] = useState<
    notificationDataInterface[]
  >([]);

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  // const handleNotificationPress = () => {
  //   navigation.navigate("notificationReviewScreen" as never);
  // };

  const fetchNotifications = async (access_token: string) => {
    try {
      const config = {
        headers: {
          authorization: `Bearer ${access_token}`,
        },
      };
      console.log("accessToken", access_token);

      const { data } = await axios.get(`${API_HOSTNAME}/notifications`, config);

      setNotifications(data);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchNotifications(data.token.access_token);
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, []);
  const [webhookData, setWebhookData] = useState(null);
  console.log("chale tho dekho ", webhookData);
  useEffect(() => {
    const socket = io("http://localhost:9000", {
      query: { userId: user?.user.id },
    });

    // Listen for 'webhookEvent' events
    socket.on("webhookEvent", (data) => {
      console.log("Received webhook data:", data);
      setWebhookData(data);
    });

    // Clean up the connection when the component is unmounted
    return () => {
      socket.disconnect();
    };
  }, [user]);
  return (
    <View>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.hamburgerIcon} onPress={openDrawer}>
          <MaterialIcons name="menu" size={32} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Notifications</Text>
        </View>
        <TouchableOpacity style={styles.notificationBellSection}>
          <FontAwesome name="bell" size={24} color="#fdc100" />
        </TouchableOpacity>
      </View>
      <View>
        <FlatList
          data={notifications}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <NotificationComponent
              accountName={item.notificationBy}
              campaignStatusText={item.notificationHeading}
              notificationText={item.notificationDescription}
              notificationTime={item.created_at}
              campaignStatus={item.notificationStatus}
              notificationReadStatus={item.is_read}
              imageUrl={item.notificationPicture.img_url}
              // onPress={handleNotificationPress}
            />
          )}
        />
      </View>
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#4267B2",
    flexDirection: "row",
  },
  hamburgerIcon: {
    flex: 0.1,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  welcomeNote: {
    flex: 0.8,
    justifyContent: "center",
    padding: 12,
  },
  notificationBellSection: {
    flex: 0.1,
    padding: 12,
    justifyContent: "center",
  },
  welcomeText: {
    color: "#fff",
    fontSize: 18,
  },
});

import React, { useEffect, useState } from "react";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Colors from "../../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { ProgressBar } from "react-native-paper";
import AntDesign from "react-native-vector-icons/AntDesign";
import {
  Entypo,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { getUserData, UserData } from "../../utils/logindDetails.utils";

const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [user, setUser] = useState<UserData | null>(null);

  const handleNavigation = (screenName: string) => {
    navigation.navigate(screenName);
  };

  const fetchUserLoginDetails = async () => {
    const data = await getUserData();
    if (data) {
      setUser(data);
    }
  };

  useEffect(() => {
    fetchUserLoginDetails();
  }, []);

  const profileCompleted = 43;
  return (
    <>
      {user && (
        <View style={{ backgroundColor: Colors.lightGray, height: "100%" }}>
          <StatusBar
            backgroundColor={Colors.lightGray}
            barStyle="dark-content"
          />
          <ScrollView>
            <View
              style={{
                margin: 15,
                flexDirection: "row",
                borderBottomWidth: 0.25,
                paddingBottom: 5,
                borderBottomColor: Colors.darkText,
                maxHeight: 200,
                alignItems: "center",
              }}>
              <Image
                source={require("../../assets/avatar.jpg")}
                style={{
                  height: 80,
                  width: 80,
                  borderRadius: 100,
                }}
              />
              <View style={{ flexDirection: "column", marginLeft: 20 }}>
                <Text style={{ fontWeight: "500", fontSize: 18 }}>
                  {`${user.user.first_name} ${user.user.last_name}`}
                </Text>
              </View>
            </View>

            <View
              style={{
                borderBottomWidth: 0.5,
                borderBottomColor: Colors.darkText,
                maxHeight: 150,
                marginHorizontal: 20,
                paddingVertical: 10,
              }}>
              <TouchableOpacity
                onPress={() => handleNavigation("editProfileScreen")}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text>Complete your profile</Text>
                  <FontAwesome
                    name="chevron-right"
                    color={Colors.text}
                    size={10}
                    style={{ marginLeft: 5 }}
                  />
                </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, marginTop: 10 }}>
                Complete the sections marked below to finish your{"\n"}profile
                and start earning
              </Text>
              <ProgressBar
                progress={0.4}
                color="#fdc100"
                style={{ width: "100%", height: 5, marginTop: 10 }}
              />
              <Text
                style={{
                  textAlign: "right",
                  fontWeight: "bold",
                }}>{`${profileCompleted} %`}</Text>
            </View>

            <View style={{ marginVertical: "3%" }}>
              <Text
                style={{
                  marginHorizontal: 20,
                  marginVertical: 8,
                  fontWeight: "500",
                  fontSize: 18,
                }}>
                Account
              </Text>
              <TouchableOpacity
                onPress={() => handleNavigation("editProfileScreen")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <FontAwesome
                    name="user-circle-o"
                    size={21}
                    color="black"
                    style={styles.profileScreenIcons}
                  />
                  <Text style={{ fontSize: 16 }}>General Details</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNavigation("personalInformation")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <MaterialCommunityIcons
                    name="card-account-details-outline"
                    size={21}
                    color="black"
                    style={styles.profileScreenIcons}
                  />
                  <Text style={{ fontSize: 16 }}>Personal Details</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNavigation("editContactDetailScreen")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <AntDesign
                    name="contacts"
                    size={21}
                    style={{ marginRight: 20 }}
                  />
                  <Text style={{ fontSize: 16 }}>Contact Details</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNavigation("panDetails")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <Entypo
                    name="v-card"
                    size={21}
                    color="black"
                    style={{ marginRight: 20 }}
                  />
                  <Text style={{ fontSize: 16 }}>PAN Details</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNavigation("pricingScreen")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={21}
                    color="black"
                    style={styles.profileScreenIcons}
                  />
                  <Text style={{ fontSize: 16 }}>Pricing</Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginVertical: "3%" }}>
              <Text
                style={{
                  marginHorizontal: 20,
                  marginVertical: 8,
                  fontWeight: "500",
                  fontSize: 18,
                }}>
                Support
              </Text>
              <TouchableOpacity
                onPress={() => handleNavigation("FAQsScreen")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <AntDesign
                    name="exclamationcircleo"
                    size={20}
                    style={{ marginRight: 20 }}
                  />
                  <Text style={{ fontSize: 16 }}>FAQs</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNavigation("contactUsScreen")}
                activeOpacity={0.6}>
                <View style={styles.detailsContainer}>
                  <FontAwesome
                    name="comment-o"
                    size={20}
                    style={{ marginRight: 20 }}
                  />
                  <Text style={{ fontSize: 16 }}>Contact us</Text>
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  detailsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    borderBottomWidth: 0.25,
    borderBottomColor: Colors.darkText,
    paddingVertical: 20,
  },
  profileScreenIcons: {
    marginRight: 20,
  },
});

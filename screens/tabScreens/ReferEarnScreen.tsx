import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  TextInput,
  Image,
  ScrollView,
  Button,
  FlatList,
} from "react-native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { BarChart } from "react-native-gifted-charts";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const ReferEarnScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const barData = [
    { value: 250, label: "Mon" },
    { value: 500, label: "Tue" },
    { value: 745, label: "Wed" },
    { value: 320, label: "Thu" },
    { value: 600, label: "Fri" },
    { value: 256, label: "Sat" },
    { value: 300, label: "Sun" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Last Week");

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleSelectOption = (option: React.SetStateAction<string>) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  const backButtonPressed = () => {
    navigation.goBack();
  };

  const handleTermsButtonPress = () => {
    navigation.navigate("termsScreen");
  };

  //fdbb

  // // const [contacts, setContacts] = useState<Contacts.Contact[]>([]);

  // // Request permission to access contacts
  // const getContactsPermission = async () => {
  //   const { status } = await Contacts.requestPermissionsAsync();
  //   if (status === "granted") {
  //     loadContacts();
  //   } else {
  //     alert("Permission to access contacts was denied");
  //   }
  // };

  // // Function to load contacts
  // const loadContacts = async () => {
  //   const { data } = await Contacts.getContactsAsync({
  //     fields: [Contacts.Fields.PhoneNumbers],
  //   });

  //   if (data.length > 0) {
  //     setContacts(data);
  //   }
  // };

  // useEffect(() => {
  //   getContactsPermission();
  // }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#4267B2" />
        </TouchableOpacity>
        <Text style={styles.headingText}>Refer & Earn</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={handleTermsButtonPress}>
          <Text style={styles.termsButtonText}>Terms</Text>
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View style={styles.referalIncomeView}>
          <Text style={styles.referalIncomeText}>Referal Income</Text>
          <TouchableOpacity
            style={styles.weekDropdownButton}
            onPress={toggleDropdown}>
            <Text style={styles.weekDropdownText}>{selectedOption}</Text>
            <AntDesign
              name={isOpen ? "up" : "down"}
              size={18}
              color="#787575"
              style={{ marginLeft: 7 }}
            />
          </TouchableOpacity>
          {isOpen && (
            <View style={styles.dropdownContainer}>
              <TouchableOpacity
                style={styles.dropdownOption}
                onPress={() => handleSelectOption("Last Week")}>
                <Text style={{ color: "#787575" }}>Last Week</Text>
              </TouchableOpacity>
              <View style={styles.horizontalLine} />
              <TouchableOpacity
                style={styles.dropdownOption}
                onPress={() => handleSelectOption("Last Month")}>
                <Text style={{ color: "#787575" }}>Last Month</Text>
              </TouchableOpacity>
              <View style={styles.horizontalLine} />
              <TouchableOpacity
                style={styles.dropdownOption}
                onPress={() => handleSelectOption("Last Year")}>
                <Text style={{ color: "#787575" }}>Last Year</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <View style={styles.barChartView}>
          <BarChart
            spacing={boxSize / 12}
            barWidth={7}
            noOfSections={3}
            barBorderTopLeftRadius={4}
            barBorderTopRightRadius={4}
            frontColor="#4267B2"
            data={barData}
            yAxisThickness={0}
            xAxisThickness={1}
            yAxisTextStyle={{ color: "#787575" }}
            xAxisLabelTextStyle={{ color: "#787575" }}
            xAxisColor={"#787575"}
          />
        </View>
        <View style={styles.moneyWithdrawMasterView}>
          <Text style={styles.totalMoneyText}>₹2687.00</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.withdrawButtonView}
            onPress={() => navigation.navigate("withdrawScreen")}>
            <Text style={styles.withdrawButtonText}>Withdraw</Text>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.horizontalLine,
            { marginTop: 30, marginHorizontal: 20 },
          ]}
        />
        <View style={styles.textInputView}>
          <TextInput
            placeholder="https://bit.ly/3qnrUr7"
            style={styles.textInputField}
          />
          <TouchableOpacity activeOpacity={0.56} style={styles.copyButton}>
            <Text style={styles.copyButtonText}>Copy</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.shareViaHeadingView}>
          <View style={[styles.horizontalLine, { width: boxSize / 4 }]} />
          <Text style={styles.shareViaHeadingText}>Or Share Via</Text>
          <View style={[styles.horizontalLine, { width: boxSize / 4 }]} />
        </View>

        <View style={styles.socialMediaButtonMasterView}>
          <TouchableOpacity activeOpacity={0.7} style={styles.socialButton}>
            <Image
              source={require("../../assets/google.png")}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.socialButton}>
            <Image
              source={require("../../assets/facebook.png")}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.socialButton}>
            <Image
              source={require("../../assets/insta_color.png")}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.socialButton}>
            <Image
              source={require("../../assets/linkedin.png")}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.socialButton}>
            <Entypo name="dots-three-horizontal" size={24} color="#AAAAAA" />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.horizontalLine,
            { marginTop: 30, marginHorizontal: 20 },
          ]}
        />

        <View style={styles.contactMasterView}>
          <Text style={styles.contactHeadingText}>Contacts</Text>

          {/* <View>
            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>

            <View style={styles.contactView}>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/man.jpg")}
                  style={styles.contactPersonImage}
                />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.contactPersonName}>Rajat Gautam</Text>
                  <Text style={styles.contactPersonNumber}>+91-7014863354</Text>
                </View>
              </View>
              <View style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Invite</Text>
              </View>
            </View>
          </View> */}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 30,
    alignItems: "center",
    marginBottom: 30,
  },
  headingText: {
    fontSize: 20,
    fontWeight: "500",
  },
  termsButtonText: {
    color: "#4267B2",
    fontSize: 15,
    fontWeight: "500",
  },
  referalIncomeView: {
    flexDirection: "row",
    paddingHorizontal: 20,
    justifyContent: "space-between",
    alignItems: "center",
  },
  referalIncomeText: {
    fontSize: 18,
    fontWeight: "500",
  },
  weekDropdownButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  weekDropdownText: {
    color: "#787575",
    fontSize: 15,
  },
  dropdownContainer: {
    position: "absolute",
    top: 30,
    right: 25,
    backgroundColor: "#FFF",
    borderRadius: 5,
    zIndex: 2,
  },
  dropdownOption: {
    padding: 10,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: "#D6D6D6",
  },
  barChartView: {
    marginTop: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  moneyWithdrawMasterView: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 30,
    alignItems: "center",
  },
  totalMoneyText: {
    fontSize: boxSize / 13,
    fontWeight: "bold",
  },
  withdrawButtonView: {
    backgroundColor: "#B0C7F3",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  withdrawButtonText: {
    color: "#4267B2",
    fontSize: boxSize / 28,
    fontWeight: "500",
  },
  textInputView: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  textInputField: {
    backgroundColor: "#EFEFEF",
    height: boxSize / 6.5,
    paddingHorizontal: 20,
    borderRadius: 10,
    fontSize: boxSize / 28,
  },
  copyButton: {
    backgroundColor: "#C8C8D0",
    height: boxSize / 6.5,
    width: boxSize / 4.5,
    borderRadius: 10,
    position: "absolute",
    right: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  copyButtonText: {
    color: "#2a272a",
    fontSize: boxSize / 28,
  },
  socialMediaButtonMasterView: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 30,
    justifyContent: "space-between",
  },
  socialButton: {
    width: boxSize / 7,
    height: boxSize / 7,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#D6D6D6",
    borderRadius: 10,
  },
  shareViaHeadingView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 30,
  },
  shareViaHeadingText: {
    fontSize: boxSize / 28,
    fontWeight: "500",
    color: "#787575",
  },
  socialIconImage: {
    width: boxSize / 25,
    height: boxSize / 25,
  },
  contactMasterView: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  contactHeadingText: {
    fontSize: boxSize / 22,
    fontWeight: "600",
  },
  contactPersonImage: {
    width: boxSize / 7.5,
    height: boxSize / 7.5,
    borderRadius: 10,
  },
  contactView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#D6D6D6",
    paddingVertical: 20,
  },
  contactPersonName: {
    fontSize: boxSize / 22,
    fontWeight: "500",
  },
  contactPersonNumber: {
    fontSize: boxSize / 27,
    color: "#909090",
  },
  inviteButton: {
    backgroundColor: "#C8C8D0",
    width: boxSize / 5,
    height: boxSize / 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  inviteButtonText: {
    color: "#2a272a",
    fontSize: boxSize / 28,
  },
});

export default ReferEarnScreen;

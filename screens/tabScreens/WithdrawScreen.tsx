import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Image,
} from "react-native";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const WithdrawScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const backButtonPressed = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#4267B2" />
        </TouchableOpacity>
        <Text style={styles.headingText}>Withdraw</Text>
        <TouchableOpacity activeOpacity={0.9}>
          <Text style={styles.termsButtonText}>Terms</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.balanceBoxView}>
        <Text style={styles.balanceTextLabel}>Balance</Text>
        <Text style={styles.balanceNumberText}>₹2648.00</Text>
      </View>
      <View style={styles.amountMasterView}>
        <Text style={styles.amountHeadingText}>Amount</Text>
        <View style={styles.textInputView}>
          <TextInput placeholder="250" style={styles.textInputField} />
          <TouchableOpacity activeOpacity={0.56} style={styles.copyButton}>
            <Text style={styles.copyButtonText}>₹</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.withdrawToMasterView}>
        <Text style={styles.withdrawToHeadingText}>Withdraw To</Text>
        <View style={styles.paymentOptionBoxView}>
          <View style={styles.paymentOptionCard}>
            <Image
              source={require("../../assets/mastercard.png")}
              style={styles.paymentGatewayIcon}
            />
            <Text style={styles.paymentGatewayNameText}>MasterCard</Text>
          </View>

          <View style={styles.paymentOptionCard}>
            <Image
              source={require("../../assets/visa.png")}
              style={styles.paymentGatewayIcon}
            />
            <Text style={styles.paymentGatewayNameText}>Visa</Text>
          </View>

          <View style={styles.paymentOptionCard}>
            <Image
              source={require("../../assets/paypal.png")}
              style={{
                width: boxSize / 13,
                height: boxSize / 13,
                marginLeft: 15,
              }}
            />
            <Text style={[styles.paymentGatewayNameText, { marginTop: 10 }]}>
              PayPal
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.customerDetailsMasterView}>
        <Text style={styles.customerDetailsLabel}>Card Holder's Name</Text>
        <View style={styles.textInputView}>
          <TextInput placeholder="John Doe" style={styles.textInputField} />
        </View>

        <Text style={[styles.customerDetailsLabel, { marginTop: 20 }]}>
          Card Number
        </Text>
        <View style={styles.textInputView}>
          <TextInput
            placeholder="4242 - 4242 - 4242 - 4242"
            style={styles.textInputField}
          />
        </View>
      </View>
      <TouchableOpacity style={styles.withdrawButton}><Text style={styles.withdrawButtonText}>Withdraw</Text></TouchableOpacity>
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
  },
  headingText: {
    fontSize: 20,
    fontWeight: "500",
  },
  termsButtonText: {
    color: "transparent",
    fontSize: 15,
    fontWeight: "500",
  },
  balanceBoxView: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    backgroundColor: "#4267B2",
    padding: 25,
    borderRadius: 10,
    alignItems: "center",
  },
  balanceTextLabel: {
    color: "#B0C7F3",
    fontSize: boxSize / 22,
  },
  balanceNumberText: {
    fontSize: boxSize / 15,
    fontWeight: "bold",
    color: "#fff",
  },
  amountMasterView: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  amountHeadingText: {
    fontSize: boxSize / 22,
    fontWeight: "500",
  },
  textInputView: {
    marginTop: 20,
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
    width: boxSize / 6.5,
    borderRadius: 10,
    position: "absolute",
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  copyButtonText: {
    color: "#2a272a",
    fontSize: boxSize / 20,
  },
  withdrawToMasterView: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  withdrawToHeadingText: {
    fontSize: boxSize / 22,
    fontWeight: "500",
  },
  paymentOptionBoxView: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
  },
  paymentOptionCard: {
    width: boxSize / 4,
    height: boxSize / 4,
    borderRadius: 10,
    alignItems: "flex-start",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#D6D6D6",
  },
  paymentGatewayIcon: {
    width: boxSize / 10,
    height: boxSize / 10,
    alignSelf: "flex-start",
    marginLeft: 15,
  },
  paymentGatewayNameText: {
    fontSize: boxSize / 30,
    fontWeight: "500",
    marginLeft: 15,
    color: "#2a272a",
  },
  customerDetailsMasterView: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  customerDetailsLabel: {
    fontSize: boxSize / 25,
    color: "#2a272a",
  },
  withdrawButton: {
    backgroundColor: '#4267B2',
    marginHorizontal: 20,
    marginTop: 30,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  withdrawButtonText: {
    color: '#fff',
    fontSize: boxSize / 25
  }
});

export default WithdrawScreen;

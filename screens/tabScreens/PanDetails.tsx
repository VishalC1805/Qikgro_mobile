import { Entypo, FontAwesome } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { getUserData, UserData } from "../../utils/logindDetails.utils";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import Toast from "react-native-toast-message";

const PanDetails: React.FC<{
  navigation: any;
}> = ({ navigation }) => {
  const [bankDetails, setBankDetails] = useState({
    account_number: "",
    pan_number: "",
    ifsc: "",
  });
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const textInputChange = (val: string, inputField: string) => {
    setBankDetails((prev) => ({
      ...prev,
      [inputField]: val,
    }));
  };
  const [enableEdit, setEnableEdit] = useState<boolean>(false);
  const showToast = (
    errorType: "error" | "success" | "info",
    errorText1: string,
    errorText2: string
  ) => {
    Toast.show({
      type: errorType,
      text1: errorText1,
      text2: errorText2,
      text1Style: { fontSize: 15 },
      text2Style: { fontSize: 12 },
    });
  };
  const handleEditButton = () => {
    setEnableEdit(true);
  };

  const handleSaveBankDetails = async () => {
    const saveBankDetailApi = `${API_HOSTNAME}/influencer/update_bank_detail`;
    const headers = { authorization: `Bearer ${user?.token.access_token}` };
    try {
      const { data } = await axios.post(saveBankDetailApi, bankDetails, {
        headers,
      });
      showToast("success", "SUCCESS!", data.message);
      setEnableEdit(false);
      navigation.navigate("Profile");
    } catch (error: any) {
      showToast("error", "Error!", error.message);
    }
  };

  const fetchInfluencerBankDetails = async (access_token: string) => {
    const fetchBankDetailApi = `${API_HOSTNAME}/influencer/bank_detail`;
    const headers = { authorization: `Bearer ${access_token}` };

    try {
      setLoading(true);
      const { data } = await axios.get(fetchBankDetailApi, { headers });
      setBankDetails({
        account_number: data.account_number,
        pan_number: data.pan_number,
        ifsc: data.ifsc,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchInfluencerBankDetails(data.token.access_token);
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {enableEdit ? (
        ""
      ) : (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.edit}
            onPress={handleEditButton}>
            <Text style={[styles.textSubmit, { color: "#fff" }]}>
              Edit <FontAwesome name="pencil" size={19} />
            </Text>
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.mainContainer}>
        <ScrollView>
          <Text style={styles.label}>ACCOUNT NUMBER</Text>
          <View style={styles.action}>
            <Entypo
              name="v-card"
              size={22}
              color="#4267B2"
              style={styles.iconStyle}
            />
            <TextInput
              placeholder="ACCOUNT NUMBER"
              placeholderTextColor="#787575"
              keyboardType="default"
              style={[styles.textInput]}
              autoCapitalize="characters"
              onChangeText={(val) => textInputChange(val, "account_number")}
              value={bankDetails.account_number}
              editable={enableEdit}
            />
          </View>
          <Text style={styles.label}>IFSC Code</Text>
          <View style={styles.action}>
            <Entypo
              name="v-card"
              size={22}
              color="#4267B2"
              style={styles.iconStyle}
            />
            <TextInput
              placeholder="IFSC"
              placeholderTextColor="#787575"
              keyboardType="email-address"
              style={[styles.textInput]}
              autoCapitalize="characters"
              onChangeText={(val) => textInputChange(val, "ifsc")}
              value={bankDetails.ifsc}
              editable={enableEdit}
            />
          </View>
          <Text style={styles.label}>PAN Number</Text>
          <View style={styles.action}>
            <Entypo
              name="v-card"
              size={22}
              color="#4267B2"
              style={styles.iconStyle}
            />
            <TextInput
              placeholder="PAN Number"
              placeholderTextColor="#787575"
              keyboardType="default"
              style={[styles.textInput]}
              autoCapitalize="characters"
              onChangeText={(val) => textInputChange(val, "pan_number")}
              value={bankDetails.pan_number}
              editable={enableEdit}
            />
          </View>

          {enableEdit ? (
            <View style={styles.button}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.submit}
                onPress={handleSaveBankDetails}>
                <Text style={[styles.textSubmit, { color: "#fff" }]}>Save</Text>
              </TouchableOpacity>
            </View>
          ) : (
            ""
          )}
        </ScrollView>
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#4267B2" />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 12,
    fontWeight: "400",
    color: "#4267B2",
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  action: {
    flexDirection: "row",
    marginTop: 0,
    paddingBottom: 5,
    marginVertical: 25,
  },
  textInput: {
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
    marginTop: 5,
    paddingBottom: 5,
    color: "black",
    flex: 1,
  },
  button: {
    alignItems: "center",
    marginTop: 30,
  },
  submit: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "#4267B2",
  },
  textSubmit: {
    fontSize: 18,
    fontWeight: "bold",
  },
  iconStyle: {
    marginTop: 10,
    marginRight: "4%",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginEnd: 12,
  },
  edit: {
    width: 100,
    height: 25,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "#4267B2",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.8)", // Optional: Semi-transparent background
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10, // Ensure it overlays on top
  },
});

export default PanDetails;

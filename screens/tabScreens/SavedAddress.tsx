import { AntDesign, Entypo } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput,
  ScrollView,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { getUserData, UserData } from "../../utils/logindDetails.utils";
import { API_HOSTNAME } from "@env";
import axios from "axios";

interface AddressDataInterface {
  id: number;
  house_no: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pin_code: string;
  mobile_no: string;
  full_name: string;
}

const SavedAddress: React.FC<{ navigation: any }> = ({ navigation }) => {
  const initialAddressData: AddressDataInterface = {
    id: 0,
    house_no: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pin_code: "",
    mobile_no: "",
    full_name: "",
  };
  const [addressData, setAddressData] =
    useState<AddressDataInterface>(initialAddressData);
  const [user, setUser] = useState<UserData | null>(null);
  const handleChange = (name: keyof AddressDataInterface, value: string) => {
    setAddressData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const backBtnPressed = () => {
    navigation.goBack();
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchAddress(data.token.access_token);
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, []);

  const fetchAddress = async (access_token: string) => {
    const GeneralDetailsApi = `${API_HOSTNAME}/mobile/address`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      const { data } = await axios.get(GeneralDetailsApi, config);
      setAddressData({
        id: data.address.id,
        house_no: data.address.house_no,
        street: data.address.street,
        landmark: data.address.landmark,
        city: data.address.city,
        state: data.address.state,
        pin_code: data.address.pin_code,
        mobile_no: data.address.mobile_no,
        full_name: data.address.full_name,
      });
    } catch (error: any) {
      showToast("error", "Error!", error.response.message);
    }
  };
  const uploadAddressDetails = async () => {
    const uploadAddressApi = `${API_HOSTNAME}/mobile/update_address`;
    if (user) {
      const headers = {
        authorization: `Bearer ${user.token.access_token}`,
      };
      try {
        const { data } = await axios.post(uploadAddressApi, addressData, {
          headers,
        });
      
      } catch (error) {
        console.log(error);
      }
    }
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}>
        <AntDesign name="arrowleft" size={26} color="#fff" />
      </TouchableOpacity>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.header}>
        <View style={{ width: "100%", aspectRatio: 16 / 6 }}>
          <Image
            source={require("../../assets/logoWhite.png")}
            style={{ flex: 1, width: undefined, height: undefined }}
            resizeMode="contain"
          />
        </View>
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[
          styles.footer,
          {
            backgroundColor: "#fff",
          },
        ]}>
        <ScrollView>
          <Text style={styles.mainHeading}>Save Your Address Here</Text>
          <View>
            <Text style={styles.labelText}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={addressData.full_name}
              onChangeText={(text) => handleChange("full_name", text)}
            />
          </View>
          <View>
            <Text style={[styles.labelText, { marginTop: 20 }]}>
              Apartment/House No.
            </Text>
            <TextInput
              style={styles.input}
              value={addressData.house_no}
              onChangeText={(text) => handleChange("house_no", text)}
            />
          </View>
          <View>
            <Text style={[styles.labelText, { marginTop: 20 }]}>Street</Text>
            <TextInput
              style={styles.input}
              value={addressData.street}
              onChangeText={(text) => handleChange("street", text)}
            />
          </View>
          <View>
            <Text style={[styles.labelText, { marginTop: 20 }]}>Landmark</Text>
            <TextInput
              value={addressData.landmark}
              style={styles.input}
              onChangeText={(text) => handleChange("landmark", text)}
            />
          </View>
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              justifyContent: "space-between",
            }}>
            <View style={{ flex: 0.47 }}>
              <Text style={[styles.labelText, { marginTop: 20 }]}>City</Text>
              <TextInput
                style={styles.input}
                value={addressData.city}
                onChangeText={(text) => handleChange("city", text)}
              />
            </View>
            <View style={{ flex: 0.47 }}>
              <Text style={[styles.labelText, { marginTop: 20 }]}>State</Text>
              <TextInput
                value={addressData.state}
                style={styles.input}
                onChangeText={(text) => handleChange("state", text)}
              />
            </View>
          </View>
          <View>
            <Text style={[styles.labelText, { marginTop: 20 }]}>Pin Code</Text>
            <TextInput
              style={styles.input}
              value={addressData.pin_code}
              onChangeText={(text) => handleChange("pin_code", text)}
              keyboardType="numeric"
            />
          </View>
          <View>
            <Text style={[styles.labelText, { marginTop: 20 }]}>
              Contact No.
            </Text>
            <TextInput
              style={styles.input}
              value={addressData.mobile_no}
              onChangeText={(text) => handleChange("mobile_no", text)}
              keyboardType="numeric"
            />
          </View>
        </ScrollView>
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.7}
          onPress={uploadAddressDetails}>
          <Text style={{ color: "#fff", fontSize: 15 }}>Save</Text>
        </TouchableOpacity>
      </Animatable.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4267B2",
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  footer: {
    flex: 3,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  mainHeading: {
    color: "#4267B2",
    fontSize: 22,
    alignSelf: "center",
    marginBottom: 20,
  },
  labelText: {
    color: "#808080",
  },
  input: {
    height: 40,
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
  },
  saveButton: {
    backgroundColor: "#4267B2",
    marginTop: 20,
    padding: 15,
    width: "70%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
  },
});

export default SavedAddress;
function showToast(arg0: string, arg1: string, message: any) {
  throw new Error("Function not implemented.");
}

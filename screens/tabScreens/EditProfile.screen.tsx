import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import Colors from "../../constants/Colors";
import ImageSelector from "../../components/ImageSelector.component";
import {
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import MaleFemaleRadioComponent from "../../components/MaleFemaleRadioComponent";
import Toast from "react-native-toast-message";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import { getUserData, UserData } from "../../utils/logindDetails.utils";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

type MaterialCommunityIconName = keyof typeof MaterialCommunityIcons.glyphMap;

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

const radioData = [
  {
    radioButtonName: "Male",
    radioButtonIcon: "gender-male",
    backgroundColor: "rgba(80, 200, 239, 0.2)",
    borderColor: "#50C8EF",
    textColor: "#50C8EF",
    radioButtonIconColor: "#50C8EF",
    value: "M",
  },
  {
    radioButtonName: "Female",
    radioButtonIcon: "gender-female",
    backgroundColor: "rgba(252, 124, 180, 0.2)",
    borderColor: "#FC7CB4",
    textColor: "#FC7CB4",
    radioButtonIconColor: "#FC7CB4",
    value: "F",
  },
  {
    radioButtonName: "Others",
    radioButtonIcon: "gender-male-female-variant",
    backgroundColor: "rgba(156, 16, 224, 0.2)",
    borderColor: "#9C10E0",
    textColor: "#9C10E0",
    radioButtonIconColor: "#9C10E0",
    value: "O",
  },
];

const EditProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [date, setDate] = useState(new Date());
  const [mode, setMode] = useState<"date" | "time" | "datetime">("date");
  const [show, setShow] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [generalDetails, setGeneralDetails] = useState<{
    first_name: string;
    last_name: string;
    profileImage: string | null;
    dob: Date | null;
    gender: string;
  }>({
    first_name: "",
    last_name: "",
    profileImage: null,
    dob: null,
    gender: "",
  });

  const fetchUserPersonalDetails = async (access_token: string) => {
    const GeneralDetailsApi = `${API_HOSTNAME}/mobile/general_details`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      setLoading(true);
      const { data } = await axios.get(GeneralDetailsApi, config);
      setGeneralDetails(() => ({
        first_name: data.first_name,
        last_name: data.last_name,
        profileImage: data.profile_picture.img_url,
        dob: new Date(data.dob),
        gender: data.gender,
      }));
    } catch (error: any) {
      showToast("error", "Error!", error.response.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRadioButtonPress = (radioButtonName: string) => {
    setGeneralDetails({
      ...generalDetails,
      gender: radioButtonName === generalDetails.gender ? "" : radioButtonName,
    });
  };

  const onChange = (event: any, selectedDate: Date | undefined) => {
    setShow(false);
    if (selectedDate) {
      setGeneralDetails((prev) => ({
        ...prev,
        dob: selectedDate,
      }));
    }
  };
  const showMode = (currentMode: "date" | "time" | "datetime") => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode("date");
  };

  const handleImagePick = (imageURI: string | null) => {
    setGeneralDetails({
      ...generalDetails,
      profileImage: imageURI,
    });
  };

  const updateGeneralProfile = async (access_token: string) => {
    const apiUrl = `${API_HOSTNAME}/users/profile-update`;
    const headers = {
      authorization: `Bearer ${access_token}`,
      "Content-Type": "application/json",
    };
    const requestBody = {
      first_name: generalDetails.first_name,
      last_name: generalDetails.last_name,
      gender: generalDetails.gender,
      dob: generalDetails.dob && generalDetails.dob.toISOString().split("T")[0],
    };
    try {
      setLoading(true);
      const response = await axios.put(apiUrl, requestBody, { headers });
      showToast("success", "Success", response.data.message);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const submitButtonPressed = () => {
    if (
      !generalDetails.first_name.trim() ||
      !generalDetails.last_name.trim() ||
      generalDetails.first_name.trim().length < 3 ||
      generalDetails.last_name.trim().length < 3
    ) {
      let errorMessage = "";
      if (!generalDetails.first_name.trim()) {
        errorMessage = "Please enter your FIRST NAME.";
      } else if (generalDetails.first_name.trim().length < 3) {
        errorMessage = "First Name should be at least 3 characters long.";
      } else if (!generalDetails.last_name.trim()) {
        errorMessage = "Please enter your LAST NAME.";
      } else if (generalDetails.last_name.trim().length < 3) {
        errorMessage = "Last Name should be at least 3 characters long.";
      }
      showToast("error", "Error!", errorMessage);
      return;
    } else {
      if (user) {
        updateGeneralProfile(user.token.access_token);
      }
    }
  };

  const formatDate = (date: Date | null): string => {
    if (!date || isNaN(date.getTime())) return "";
    return date.toISOString().split("T")[0];
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchUserPersonalDetails(data.token.access_token);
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
      <StatusBar backgroundColor={Colors.background} barStyle="dark-content" />

      <View style={styles.footer}>
        <ScrollView>
          <View style={styles.ImageContainer}>
            <ImageSelector onImagePick={handleImagePick} />
          </View>
          <View
            style={{
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              marginTop: boxSize / 20,
              flexDirection: "row",
            }}>
            <FontAwesome
              name="user"
              size={21}
              color="#4267B2"
              style={styles.lockIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor="#787575"
              autoComplete="off"
              value={generalDetails.first_name}
              onChangeText={(text) =>
                setGeneralDetails({ ...generalDetails, first_name: text })
              }
            />
          </View>

          <View
            style={{
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              marginTop: boxSize / 20,
              flexDirection: "row",
            }}>
            <FontAwesome
              name="user"
              size={21}
              color="#4267B2"
              style={styles.lockIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Last name"
              placeholderTextColor="#787575"
              value={generalDetails.last_name}
              onChangeText={(text) =>
                setGeneralDetails({ ...generalDetails, last_name: text })
              }
            />
          </View>

          <TouchableOpacity
            onPress={showDatepicker}
            activeOpacity={0.7}
            style={{
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              marginTop: boxSize / 20,
              flexDirection: "row",
            }}>
            <Ionicons
              name="calendar-sharp"
              size={21}
              color="#4267B2"
              style={styles.lockIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Your Date of Birth"
              placeholderTextColor="#787575"
              editable={false}
              value={formatDate(generalDetails.dob)}
            />
          </TouchableOpacity>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={generalDetails.dob ?? new Date()}
              mode={mode}
              onChange={onChange}
            />
          )}

          <View
            style={{
              flexDirection: "row",
              marginTop: 20,
              alignItems: "center",
              justifyContent: "space-evenly",
            }}>
            {radioData.map((data, index) => (
              <MaleFemaleRadioComponent
                key={index}
                radioButtonName={data.radioButtonName}
                radioButtonIcon={
                  data.radioButtonIcon as MaterialCommunityIconName
                }
                backgroundColor={data.backgroundColor}
                borderColor={data.borderColor}
                textColor={data.textColor}
                radioButtonIconColor={data.radioButtonIconColor}
                isSelected={data.value === generalDetails.gender}
                onPress={() => handleRadioButtonPress(data.value)}
              />
            ))}
          </View>

          <View style={styles.button}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.submit, { backgroundColor: Colors.primary }]}
              onPress={submitButtonPressed}>
              <Text style={[styles.textSubmit, { color: "#fff" }]}>Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#4267B2" />
        </View>
      )}
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  footer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  action: {
    flexDirection: "row",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
    paddingBottom: 5,
    marginVertical: 25,
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === "ios" ? 0 : -12,
    paddingLeft: 10,
    color: "black",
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
  },
  textSubmit: {
    fontSize: 18,
    fontWeight: "bold",
  },
  selectedNicheContainer: {
    marginTop: 5,

    borderRadius: 5,
  },
  selectedNicheLabel: {
    fontSize: 18,
  },
  NicheContainer: {
    marginTop: 1,
    marginBottom: 10,
  },
  gender: { marginBottom: 10, fontSize: 13 },
  selectedNiche: {
    flexDirection: "row",
    paddingLeft: 8,
    paddingVertical: 14,
    borderRadius: 8,
    width: "100%",
    borderWidth: 0.5,
    borderColor: "gray",
  },
  ImageContainer: { alignItems: "center", marginBottom: "5%" },
  input: {
    width: "80%",
    height: 40,
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
    color: "#000",
    fontSize: 15,
  },
  lockIcon: {
    marginRight: 10,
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

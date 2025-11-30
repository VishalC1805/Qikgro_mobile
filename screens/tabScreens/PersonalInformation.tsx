import {
  AntDesign,
  Entypo,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  Modal,
  ActivityIndicator,
} from "react-native";
import ChipsComponent from "../../components/ChipsComponent";
import { Niche, Language } from "../../constants/NicheLanguageData";
import { Dropdown } from "react-native-element-dropdown";
import Toast from "react-native-toast-message";
import {
  FormDataContext,
  locationDataInterface,
} from "../../utils/context/formData";
import { getUserData, UserData } from "../../utils/logindDetails.utils";
import { API_HOSTNAME } from "@env";
import axios from "axios";

type DropdownValueType = string | null;

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const PersonalInformation: React.FC<{
  navigation: any;
}> = ({ navigation }) => {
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

  const [text, setText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalHeading, setModalHeading] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedNiche, setSelectedNiche] = useState("");
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isFocus, setIsFocus] = useState(false);
  const [formData, setFormData] = useState({
    interests: "",
    niche: "",
    language: "",
    location: 0,
  });
  const { state } = useContext(FormDataContext);
  const { niche, locationData, languageData } = state;

  const [locationDataArray, setLocationDataArray] = useState<
    { label: string; value: number }[]
  >([{ label: "select value", value: 0 }]);

  const [formDataArray, setFormDataArray] = useState<{
    location: { label: string; value: number }[];
    niche: { id: number; niche_name: string }[];
    language: { id: number; language_name: string }[];
  }>({
    location: [{ label: "", value: 0 }],
    niche: [{ id: 0, niche_name: "" }],
    language: [{ id: 0, language_name: "" }],
  });

  const createLocationDropDownArray = (
    locationData: locationDataInterface[]
  ) => {
    return locationData.map((location) => ({
      label: `${location.location_title}, ${location.location_description}, ${location.country}`,
      value: location.id,
    }));
  };

  useEffect(() => {
    if (locationData) {
      const data: { label: string; value: number }[] =
        createLocationDropDownArray(locationData);
      if (data) {
        setLocationDataArray(data);
        setFormDataArray((prev) => ({
          ...prev,
          location: data,
        }));
      }
    }

    if (niche) {
      const data: { id: number; niche_name: string }[] = niche.map(
        (niche_data) => ({
          id: niche_data.id,
          niche_name: niche_data.niche_name,
        })
      );
      if (data) {
        setFormDataArray((prev) => ({
          ...prev,
          niche: data,
        }));
      }
    }

    if (languageData) {
      const data: { id: number; language_name: string }[] = languageData.map(
        (language) => ({
          id: language.id,
          language_name: language.language_name,
        })
      );
      if (data) {
        setFormDataArray((prev) => ({
          ...prev,
          language: data,
        }));
      }
    }
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getUserData();
        if (data) {
          console.log("sds");
          await fetchUserPersonalDetails(data.token.access_token);
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLanguageChipPress = (value: string) => {
    const selectedLanguageObject = Language.find(
      (language) => language.language_name === value
    );
    if (selectedLanguageObject) {
      setFormData({
        ...formData,
        language: selectedLanguageObject.id.toString(),
      });
    } else {
      console.error(`Language '${value}' not found in the Language data.`);
    }
    setModalVisible(false);
    setSelectedLanguage(value);
  };

  const handleNicheChipPress = (value: string) => {
    const selectedNicheObject = Niche.find(
      (niche) => niche.niche_name === value
    );
    if (selectedNicheObject) {
      setFormData({ ...formData, niche: selectedNicheObject.id.toString() });
    } else {
      console.error(`Niche '${value}' not found in the Language data.`);
    }
    setModalVisible(false);
    setSelectedNiche(value);
  };

  const onChangeText = (inputText: React.SetStateAction<string>) => {
    setText(inputText);
  };

  const handleTextInputPress = (heading: string) => {
    setModalHeading(heading);
    setModalVisible(true);
  };

  const backBtnPressed = () => {
    navigation.goBack();
  };

  const submitBtnPressed = async () => {
    // Check if any field is empty
    if (
      !formData.interests.trim() ||
      (!formData.niche.trim() && formData.interests.trim()) ||
      (!formData.language.trim() &&
        formData.niche.trim() &&
        formData.interests.trim()) ||
      !formData.location
    ) {
      // Construct error message based on which field is empty
      let errorMessage = "";
      if (!formData.interests.trim()) {
        errorMessage = "We need your INTERESTS to move forward.";
      } else if (!formData.niche.trim()) {
        errorMessage = "Please select a NICHE to move forward.";
      } else if (!formData.language.trim()) {
        errorMessage = "Please select a LANGUAGE to move forward.";
      } else if (!formData.location) {
        errorMessage = "Please select a LOCATION to move forward.";
      }

      showToast("error", "Error!", errorMessage);
      return;
    }

    if (user && user.token) {
      try {
        setLoading(true);
        const config = {
          headers: {
            authorization: `Bearer ${user.token.access_token}`,
            "Content-Type": "application/json",
          },
        };
        const updatePersonalDetailsApi = `${API_HOSTNAME}/influencer/personal_details-update`;
        const requestBody = {
          interest: formData.interests,
          city: formData.location,
          niche: Number(formData.niche),
          language: Number(formData.language),
        };
        console.log("request Body", requestBody);
        const { data } = await axios.put(
          updatePersonalDetailsApi,
          requestBody,
          config
        );
        showToast("success", "Success!", data.message);
        navigation.navigate("Profile");
      } catch (error: any) {
        showToast("error", "Error!", error.message);
      } finally {
        setLoading(false);
      }
    }

    // If all fields are filled, proceed with navigation
  };

  const fetchUserPersonalDetails = async (access_token: string) => {
    const PersonalDetailsApi = `${API_HOSTNAME}/mobile/personal_details`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };

    try {
      const { data } = await axios.get(PersonalDetailsApi, config);
      console.log(data);
      setFormData((prev) => ({
        ...prev,
        interests: data.interest,
        niche: data.niche.id.toString(),
        language: data.language.id.toString(),
        location: data.city.id,
      }));
      console.log(formData);
    } catch (error: any) {
      console.log("error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}>
        <AntDesign name="arrowleft" size={26} color="#4267B2" />
      </TouchableOpacity>
      <View style={styles.mainContentView}>
        <View>
          <Image
            source={require("../../assets/personalInformation.jpg")}
            style={styles.forgotPasswordImage}
          />
        </View>
        <Text style={styles.mainHeadingText}>Personal Details</Text>
        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 20,
            flexDirection: "row",
          }}>
          <AntDesign
            name="heart"
            size={18}
            color="#4267B2"
            style={styles.lockIcon}
          />
          <TextInput
            style={styles.input}
            onChangeText={(text) => {
              setFormData((prev) => ({ ...prev, interests: text }));
              onChangeText(text);
            }}
            value={formData.interests}
            placeholder="Interests: Roast, Spoof, Funny"
            placeholderTextColor="#787575"
          />
        </View>
        <TouchableOpacity
          onPress={() => handleTextInputPress("Niche")}
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 25,
            flexDirection: "row",
          }}>
          <MaterialCommunityIcons
            name="target-account"
            size={21}
            color="#4267B2"
            style={styles.lockIcon}
          />
          <TextInput
            editable={false}
            style={styles.input}
            placeholder="Niche"
            value={(() => {
              const nicheValue = Niche.find(
                (niche) => niche.id === Number(formData.niche)
              );
              return nicheValue ? nicheValue.niche_name : "";
            })()}
            placeholderTextColor="#787575"
          />
          <AntDesign
            name="caretdown"
            size={15}
            color="black"
            style={{ position: "absolute", right: boxSize / 7 }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleTextInputPress("Language")}
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: boxSize / 20,
            flexDirection: "row",
          }}>
          <Ionicons
            name="language"
            size={21}
            color="#4267B2"
            style={styles.lockIcon}
          />
          <TextInput
            editable={false}
            style={styles.input}
            placeholder="Language"
            value={(() => {
              const languageValue = Language.find(
                (language) => language.id === Number(formData.language)
              );
              return languageValue ? languageValue.language_name : "";
            })()}
            placeholderTextColor="#787575"
          />

          <AntDesign
            name="caretdown"
            size={15}
            color="black"
            style={{ position: "absolute", right: boxSize / 7 }}
          />
        </TouchableOpacity>

        <View
          style={{
            width: "90%",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            marginTop: boxSize / 20,
          }}>
          <Entypo
            color="#4267B2"
            name="location-pin"
            size={20}
            style={{ marginRight: 10 }}
          />
          <Dropdown
            dropdownPosition="top"
            style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            data={locationDataArray}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? "Select item" : "..."}
            searchPlaceholder="Search..."
            // Find the object in locationDataArray that matches formData.location
            value={
              locationDataArray.find(
                (item) => item.value === formData.location
              ) || null
            }
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(item) => {
              setFormData((prev) => ({ ...prev, location: item.value }));
              setIsFocus(false);
            }}
            renderRightIcon={() => (
              <AntDesign
                name="caretdown"
                size={15}
                color="black"
                style={{ right: 15 }}
              />
            )}
          />
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={submitBtnPressed}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        statusBarTranslucent
        onRequestClose={() => {
          setModalVisible(false);
        }}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
              <View style={{ flexDirection: "row", alignItems: "baseline" }}>
                <Text
                  style={{ color: "#787575", fontWeight: "500", fontSize: 18 }}>
                  {modalHeading}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#787575",
                    marginLeft: 5,
                    fontWeight: "500",
                  }}>
                  (Please Select 1 {modalHeading})
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setModalVisible(false);
                }}>
                <Entypo name="circle-with-cross" size={20} color="#4267B2" />
              </TouchableOpacity>
            </View>
            {modalHeading === "Language" ? (
              <ChipsComponent
                data={formDataArray.language}
                onChipPress={handleLanguageChipPress}
              />
            ) : modalHeading === "Niche" ? (
              <ChipsComponent
                data={formDataArray.niche}
                onChipPress={handleNicheChipPress}
              />
            ) : null}
          </View>
        </View>
      </Modal>
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#4267B2" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  mainContentView: {
    width: "100%",
    alignItems: "center",
  },
  mainHeadingText: {
    color: "#4267B2",
    fontWeight: "500",
    fontSize: 25,
    marginTop: boxSize / 80,
  },
  input: {
    width: "70%",
    height: 40,
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
    color: "#000",
    fontSize: 15,
  },
  lockIcon: {
    marginRight: 10,
  },
  confirmButton: {
    width: "80%",
    height: boxSize / 10,
    backgroundColor: "#4267B2",
    marginTop: boxSize / 20,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  forgotPasswordImage: {
    width: boxSize / 2,
    height: boxSize / 2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
  },
  closeButton: {
    marginTop: 10,
    color: "#4267B2",
  },
  dropdown: {
    width: "80%",
    height: 40,
    borderBottomWidth: 1,
    borderColor: "#B1B1B1",
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 14,
    color: "#787575",
  },
  selectedTextStyle: {
    fontSize: 14,
    marginLeft: 12,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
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

export default PersonalInformation;

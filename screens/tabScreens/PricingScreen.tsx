import { API_HOSTNAME } from "@env";
import { AntDesign } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { getUserData, UserData } from "../../utils/logindDetails.utils";
import axios from "axios";
import Toast from "react-native-toast-message";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

type InstagramPriceDataType = {
  sponsored_image_post: string;
  reels: string;
  giveaways_and_contests: string;
  takeover: string;
  stories_swipe_link: string;
  stories: string;
  igtv: string;
  shout_outs: string;
  live_streaming: string;
  affiliate_rates: string;
};
interface instagramServicePr1iceResponseApi {
  message: string;
  InstagramServicePrice: InstagramPriceDataType | null;
}
const formInitialStage = {
  sponsored_image_post: "",
  reels: "",
  giveaways_and_contests: "",
  takeover: "",
  stories_swipe_link: "",
  stories: "",
  igtv: "",
  shout_outs: "",
  live_streaming: "",
  affiliate_rates: "",
};
const PricingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [instagramPriceData, setInstagramPriceData] =
    useState<InstagramPriceDataType>(formInitialStage);
  const [loading, setLoading] = useState<boolean>(false);
  const [user, setUser] = useState<UserData | null>(null);
  const backButtonPressed = () => {
    navigation.goBack();
    setInstagramPriceData(formInitialStage);
  };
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

  const submitButtonPressed = async () => {
    try {
      setLoading(true);
      const access_token = user?.token.access_token;
      const apiUrl = `${API_HOSTNAME}/api/influencer/instagram_update_pricing`;
      const headers = {
        authorization: `Bearer ${access_token}`,
      };
      const { data } = await axios.post(apiUrl, instagramPriceData, {
        headers,
      });
      showToast("success", "SUCCESS!", data.message);
    } catch (error: any) {
      showToast("error", "Error!", error.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchInfluencerPricing = async (access_token: string) => {
    setLoading(true);
    const influencerPricingApi = `${API_HOSTNAME}/influencer/influencer_pricing`;
    const headers = {
      authorization: `Bearer ${access_token}`,
    };
    try {
      const { data } = await axios.get(influencerPricingApi, { headers });
      setInstagramPriceData((prev) => ({
        sponsored_image_post: data.InstagramServicePrice.sponsored_image_post,
        reels: data.InstagramServicePrice.reels,
        giveaways_and_contests:
          data.InstagramServicePrice.giveaways_and_contests,
        takeover: data.InstagramServicePrice.takeover,
        stories_swipe_link: data.InstagramServicePrice.stories_swipe_link,
        stories: data.InstagramServicePrice.stories,
        igtv: data.InstagramServicePrice.igtv,
        shout_outs: data.InstagramServicePrice.shout_outs,
        live_streaming: data.InstagramServicePrice.live_streaming,
        affiliate_rates: data.InstagramServicePrice.affiliate_rates,
      }));
    } catch (error) {
      console.log("error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchInfluencerPricing(data.token.access_token);
          setUser(data);
        }
      } catch (error) {
        console.log("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.backButton} onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Pricing</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", margin: 20, gap: 20 }}>
        <View style={[styles.headingInfoTextView, { flex: 0.2 }]}>
          <Image
            source={require("../../assets/insta_color.png")}
            style={{ width: boxSize / 8, height: boxSize / 8 }}
          />
        </View>
        <View style={[styles.headingInfoTextView, { flex: 0.8 }]}>
          <Text style={styles.headingInfoText}>
            Find tailored rates reflecting each influencer's expertise, ensuring
            beneficial partnerships that boost your brand's presence.
          </Text>
        </View>
      </View>
      <ScrollView>
        <View style={styles.pricingFormView}>
          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Sponsored Image Post:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    sponsored_image_post: numericText,
                  });
                }}
                value={instagramPriceData.sponsored_image_post}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Reels:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    reels: numericText,
                  });
                }}
                value={instagramPriceData.reels}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Giveaways & Contests:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    giveaways_and_contests: numericText,
                  });
                }}
                value={instagramPriceData.giveaways_and_contests}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Takeover:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    takeover: numericText,
                  });
                }}
                value={instagramPriceData.takeover}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Stories Swipe Link:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    stories_swipe_link: numericText,
                  });
                }}
                value={instagramPriceData.stories_swipe_link}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Stories:</Text>
            </View>

            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    stories: numericText,
                  });
                }}
                value={instagramPriceData.stories}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>IGTV:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    igtv: numericText,
                  });
                }}
                value={instagramPriceData.igtv}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Shoutouts:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    shout_outs: numericText,
                  });
                }}
                value={instagramPriceData.shout_outs}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Live Streaming:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    live_streaming: numericText,
                  });
                }}
                value={instagramPriceData.live_streaming}
              />
            </View>
          </View>

          <View style={styles.inputFieldMasterView}>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.labelText}>Affiliate Rate:</Text>
            </View>
            <View style={{ flex: 0.3 }}>
              <View style={styles.rupeesBox}>
                <Text style={{ color: "#fff" }}>₹</Text>
              </View>
              <TextInput
                placeholder="2000"
                placeholderTextColor="#B1B1B1"
                style={styles.textInputBox}
                maxLength={6}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // Filter out non-numeric characters
                  const numericText = text.replace(/[^0-9]/g, "");
                  setInstagramPriceData({
                    ...instagramPriceData,
                    affiliate_rates: numericText,
                  });
                }}
                value={instagramPriceData.affiliate_rates}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.submitButton}
        onPress={submitButtonPressed}>
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("youtubePricingScreen")}>
        <Text style={{ alignSelf: "center" }}>Youtube Pricing Screen</Text>
      </TouchableOpacity>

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
    backgroundColor: "#EBEBEB",
  },
  navbar: {
    backgroundColor: "#4267B2",
    flexDirection: "row",
  },
  backButton: {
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
  welcomeText: {
    color: "#fff",
    fontSize: 18,
  },
  headingInfoTextView: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headingInfoText: {
    fontSize: boxSize / 30,
    textAlign: "center",
    color: "#4267B2",
  },
  pricingFormView: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 5,
  },
  inputFieldMasterView: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  labelText: {
    fontSize: boxSize / 29,
    fontWeight: "500",
  },
  textInputBox: {
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#4267B2",
    paddingLeft: 40,
  },
  rupeesBox: {
    backgroundColor: "#4267B2",
    alignItems: "center",
    padding: 7,
    position: "absolute",
    paddingHorizontal: 10,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
  submitButton: {
    backgroundColor: "#4267B2",
    margin: 20,
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: boxSize / 29,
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

export default PricingScreen;

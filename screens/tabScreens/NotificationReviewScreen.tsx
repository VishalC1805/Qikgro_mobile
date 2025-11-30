import { AntDesign, FontAwesome } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  TextInput,
} from "react-native";
import FiveStarComponent from "../../components/FiveStarComponent";
import Toast from "react-native-toast-message";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const NotificationReviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {

    
  const [anyOtherFeedback, setAnyOtherFeedback] = useState<string>("");

  useEffect(() => {
    resetRatings();
    setIsBackButtonPressed(false);
    setAnyOtherFeedback(""); // Reset isBackButtonPressed when the component mounts
  }, []);

  const [rating, setRating] = useState<number>(0);
  const [showLowReviewQuestion, setShowLowReviewQuestion] = useState<{
    [key: string]: boolean;
  }>({
    "Etrhical Standards": false,
    "Adaptability": false,
    "Creativity & Strategy": false,
    "Transparency & Trust": false,
  });

  const [submitButtonDisabled, setSubmitButtonDisabled] =
    useState<boolean>(false);
  const [sectionRatings, setSectionRatings] = useState<{
    [key: string]: number;
  }>({
    "Etrhical Standards": 0,
    "Adaptability": 0,
    "Creativity & Strategy": 0,
    "Transparency & Trust": 0,
  });

  useEffect(() => {
    // Check if any rating is greater than 0
    const isAnyRatingGreaterThanZero = Object.values(sectionRatings).some(
      (rating) => rating > 0
    );
    setSubmitButtonDisabled(!isAnyRatingGreaterThanZero); // Disable the button if no rating is greater than 0
  }, [sectionRatings]);

  const handleRatingChange = (section: string, newRating: number) => {
    // Update the rating for the specific section
    setSectionRatings({
      ...sectionRatings,
      [section]: newRating,
    });

    // Update the overall rating
    let overallRating = 0;
    Object.values(sectionRatings).forEach(
      (rating) => (overallRating += rating)
    );
    setRating(overallRating / Object.keys(sectionRatings).length);

    // Update the visibility of bad review box for the specific section
    setShowLowReviewQuestion({
      ...showLowReviewQuestion,
      [section]: newRating < 4,
    });
  };

  const resetRatings = () => {
      setSectionRatings({
      "Etrhical Standards": 0,
      "Adaptability": 0,
      "Creativity & Strategy": 0,
      "Transparency & Trust": 0,
    });
    setRating(0);
  };

  const [isBackButtonPressed, setIsBackButtonPressed] =
    useState<boolean>(false);

  const backButtonPressed = () => {
    setShowLowReviewQuestion({
      "Etrhical Standards": false,
      "Adaptability": false,
      "Creativity & Strategy": false,
      "Transparency & Trust": false,
    });
    setIsBackButtonPressed(true);
    resetRatings();
    setAnyOtherFeedback("");
    navigation.goBack();
  };

  const submitButtonPressed = () => {
    setShowLowReviewQuestion({
      "Etrhical Standards": false,
      "Adaptability": false,
      "Creativity & Strategy": false,
      "Transparency & Trust": false,
    });
    setIsBackButtonPressed(true);
    resetRatings();
    setAnyOtherFeedback("");
    navigation.navigate("home");
    Toast.show({
      type: "success",
      text1: "Thank You!",
      text2: "Your review has been submitted.",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.backButton} onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Rate your experience</Text>
        </View>
      </View>
      <ScrollView>
        <View style={{ alignItems: "center", marginTop: boxSize / 15 }}>
          <Image
            source={require("../../assets/reviewUs.png")}
            style={styles.reviewUsVectorImage}
          />
        </View>
        <View style={{ paddingHorizontal: boxSize / 30, alignItems: "center" }}>
          <Text style={styles.reviewQuestionMajor}>
            How likely are you to recommend QikGro to others?
          </Text>
          <View>
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                <View style={styles.fiveStarReviewCardHeadingView}>
                  <Text style={styles.fiveStarReviewCardHeadingText}>
                    Etrhical Standards
                  </Text>
                </View>
                <FiveStarComponent
                  onRatingChange={(rating) =>
                    handleRatingChange("Etrhical Standards", rating)
                  }
                  backButtonPressed={isBackButtonPressed}
                />
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={{ fontSize: boxSize / 30 }}>
                  ( Industry Regulations Compliances )
                </Text>
              </View>
              {showLowReviewQuestion["Etrhical Standards"] && rating < 4 && (
                <View style={styles.badReviewBox}>
                  {/* <Text style={{ color: '#787575'}}>What went wrong? 🙁</Text> */}
                  <TextInput
                    placeholder="What went wrong?"
                    style={styles.badReviewTextBox}
                  />
                </View>
              )}
            </View>

            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                <View style={styles.fiveStarReviewCardHeadingView}>
                  <Text style={styles.fiveStarReviewCardHeadingText}>
                    Adaptability
                  </Text>
                </View>
                <FiveStarComponent
                  onRatingChange={(rating) =>
                    handleRatingChange("Adaptability", rating)
                  }
                  backButtonPressed={isBackButtonPressed}
                />
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={{ fontSize: boxSize / 30 }}>
                  ( Freedom for creativity )
                </Text>
              </View>
              {showLowReviewQuestion["Adaptability"] && rating < 4 && (
                <View style={styles.badReviewBox}>
                  {/* <Text style={{ color: '#787575'}}>What went wrong? 🙁</Text> */}
                  <TextInput
                    placeholder="What went wrong?"
                    style={styles.badReviewTextBox}
                  />
                </View>
              )}
            </View>

            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                <View style={styles.fiveStarReviewCardHeadingView}>
                  <Text style={styles.fiveStarReviewCardHeadingText}>
                    Creativity & Strategy
                  </Text>
                </View>
                <FiveStarComponent
                  onRatingChange={(rating) =>
                    handleRatingChange("Creativity & Strategy", rating)
                  }
                  backButtonPressed={isBackButtonPressed}
                />
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={{ fontSize: boxSize / 30 }}>
                  ( Campaign Ideas | Innovation | Strategy )
                </Text>
              </View>
              {showLowReviewQuestion["Creativity & Strategy"] && rating < 4 && (
                <View style={styles.badReviewBox}>
                  {/* <Text style={{ color: '#787575'}}>What went wrong? 🙁</Text> */}
                  <TextInput
                    placeholder="What went wrong?"
                    style={styles.badReviewTextBox}
                  />
                </View>
              )}
            </View>

            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                <View style={styles.fiveStarReviewCardHeadingView}>
                  <Text style={styles.fiveStarReviewCardHeadingText}>
                    Transparency & Trust
                  </Text>
                </View>
                <FiveStarComponent
                  onRatingChange={(rating) =>
                    handleRatingChange("Transparency & Trust", rating)
                  }
                  backButtonPressed={isBackButtonPressed}
                />
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={{ fontSize: boxSize / 30 }}>
                  ( Campaign Details | Compensations | Expectations )
                </Text>
              </View>
              {showLowReviewQuestion["Transparency & Trust"] && rating < 4 && (
                <View style={styles.badReviewBox}>
                  <TextInput
                    placeholder="What went wrong?"
                    style={styles.badReviewTextBox}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
        <View style={styles.anyOtherFeedbackView}>
          <Text style={styles.anyOtherFeedbackText}>Any other feedback?</Text>
          <TextInput
            style={styles.feedbackTextInput}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
            value={anyOtherFeedback}
            onChangeText={(text) => setAnyOtherFeedback(text)}
          />
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              styles.submitButton,
              {
                backgroundColor: submitButtonDisabled ? "#B1B1B1" : "#4267B2", // Grey when disabled, blue shade when enabled
              },
            ]}
            onPress={submitButtonPressed}
            disabled={submitButtonDisabled}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
    headerBar: {
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "red",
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
    reviewUsVectorImage: {
      width: boxSize / 1.5,
      height: boxSize / 1.5,
    },
    reviewQuestionMajor: {
      fontSize: boxSize / 25,
      fontWeight: "500",
      color: "#4267B2",
      alignSelf: "center",
    },
    fiveStarReviewCard: {
      backgroundColor: "#fff",
      width: boxSize / 2.2,
      height: boxSize / 5.2,
      borderRadius: 7,
      borderWidth: 1,
      borderColor: "#EEEEEE",
      elevation: 2,
      alignItems: "center",
      justifyContent: "center",
    },
    fiveStarReviewCardHeadingView: {
      backgroundColor: "#4267B2",
      paddingVertical: 5,
      paddingHorizontal: 8,
      borderRadius: 5,
      marginRight: 10,
    },
    fiveStarReviewCardHeadingText: {
      color: "#fff",
      fontSize: boxSize / 30,
    },
    anyOtherFeedbackView: {
      marginTop: 10,
      paddingHorizontal: 42,
      marginBottom: 10,
    },
    anyOtherFeedbackText: {
      fontSize: boxSize / 25,
      fontWeight: "500",
      color: "#4267B2",
    },
    feedbackTextInput: {
      borderRadius: 5,
      borderWidth: 1,
      borderColor: "#787575",
      marginTop: 15,
      paddingHorizontal: 15,
      paddingTop: 10,
    },
    submitButton: {
      padding: 15,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 5,
      marginTop: 10,
    },
    submitButtonText: {
      color: "#fff",
      fontSize: boxSize / 30,
    },
    badReviewBox: {
      marginTop: 5,
      backgroundColor: "#fff",
      padding: 5,
      borderRadius: 5,
    },
    badReviewTextBox: {
      backgroundColor: "#fff",
      marginTop: 10,
      borderRadius: 5,
      padding: 5,
      paddingHorizontal: 8,
      borderBottomWidth: 1,
    },
  });

export default NotificationReviewScreen

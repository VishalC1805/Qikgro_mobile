import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import GivenReviewBoxComponent from "../../components/GivenReviewBoxComponent";

const givenReviewData = [
  {
    id: 1,
    reviewSection: "Quality Campaigns",
    reviewTextMessage:
      "Celebrated a memorable dining experience at this gem! Warm ambiance, attentive staff, and culinary marvels at every turn. Each dish a flavor explosion, meticulously presented. Surprisingly reasonable prices for such quality. Highly recommend for an unforgettable meal; can't wait to return!",
    reviewTime: "2 Days Ago",
    starCount: 4
  },
  {
    id: 2,
    reviewSection: "Transparency & Trust",
    reviewTextMessage:
      "Fantastic transparency and trustworthiness! The team here is incredibly open and honest, providing clear communication and delivering on promises. I feel confident and secure in our partnership. Kudos!",
    reviewTime: "1 Week Ago",
    starCount: 3
  },
  {
    id: 3,
    reviewSection: "Data Privacy",
    reviewTextMessage:
      "Impressive commitment to data privacy! This company takes data protection seriously, ensuring that my information is always safe and secure. It's reassuring to know that my privacy is a top priority.",
    reviewTime: "3 Weeks Ago",
    starCount: 1
  },
  {
    id: 4,
    reviewSection: "Account Manager",
    reviewTextMessage:
      "My account manager is simply outstanding! Always available, attentive, and ready to go the extra mile to ensure my needs are met. Their proactive approach and expertise have been invaluable to our success.",
    reviewTime: "1 Month Ago",
    starCount: 3
  },
  {
    id: 5,
    reviewSection: "Quality Campaigns",
    reviewTextMessage:
      "Absolutely blown away by the quality of the campaigns! Each one is meticulously crafted, targeting the right audience with compelling messaging. The results speak for themselves - a true testament to the team's dedication and expertise.",
    reviewTime: "2 Months Ago",
    starCount: 2
  },
  {
    id: 6,
    reviewSection: "Transparency & Trust",
    reviewTextMessage:
      "Exceptional transparency and trust! From day one, this company has been open and honest about their processes, pricing, and expectations. It's refreshing to work with a team that values transparency as much as I do.",
    reviewTime: "3 Months Ago",
    starCount: 4
  },
  {
    id: 7,
    reviewSection: "Data Privacy",
    reviewTextMessage:
      "Top-notch data privacy practices! This company goes above and beyond to ensure that my personal information is safeguarded at all times. With the increasing concerns around data security, I feel fortunate to work with such a reliable partner.",
    reviewTime: "4 Months Ago",
    starCount: 3
  },
  {
    id: 8,
    reviewSection: "Account Manager",
    reviewTextMessage:
      "My account manager is a true superstar! They are always responsive, proactive, and genuinely invested in our success. Their strategic insights and dedication have been instrumental in driving our business forward.",
    reviewTime: "5 Months Ago",
    starCount: 1
  },
  {
    id: 9,
    reviewSection: "Quality Campaigns",
    reviewTextMessage:
      "Consistently impressed by the quality of the campaigns! Each one is thoughtfully planned and executed, delivering exceptional results time and time again. It's evident that the team here takes pride in their work.",
    reviewTime: "6 Months Ago",
    starCount: 4
  },
  {
    id: 10,
    reviewSection: "Transparency & Trust",
    reviewTextMessage:
      "Unmatched transparency and trustworthiness! This company operates with integrity and clarity, fostering a strong sense of trust and reliability. It's rare to find such transparency in today's business landscape.",
    reviewTime: "7 Months Ago",
    starCount: 5
  },
];

const GivenReviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const backButtonPressed = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.backButton} onPress={backButtonPressed}>
          <AntDesign name="arrowleft" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>Your Reviews</Text>
        </View>
      </View>
      <ScrollView style={{ padding: 20 }}>
        {givenReviewData.map((review, index) => (
          <GivenReviewBoxComponent
            key={index}
            id={review.id}
            reviewSection={review.reviewSection}
            reviewTextMessage={review.reviewTextMessage}
            reviewTime={review.reviewTime}
            starCount={review.starCount}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EBEBEB",
    flex: 1,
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
});

export default GivenReviewScreen;

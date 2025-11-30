import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

interface GivenReviewBoxComponentProps {
  id: number;
  reviewSection: string;
  reviewTextMessage: string;
  reviewTime: string;
  starCount: number;
}

const GivenReviewBoxComponent: React.FC<GivenReviewBoxComponentProps> = ({
  id,
  reviewSection,
  reviewTextMessage,
  reviewTime,
  starCount,
}) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View style={styles.reviewHeadingView}>
          <Text style={styles.reviewHeadingText}>{reviewSection}</Text>
        </View>
        <View style={{ flexDirection: "row", marginLeft: 10 }}>
          {[...Array(starCount)].map((_, index) => (
            <FontAwesome
              key={index}
              name="star"
              size={18}
              color="#fdc100"
              style={{ marginRight: 3 }}
            />
          ))}
          {[...Array(5 - starCount)].map((_, index) => (
            <FontAwesome
              key={starCount + index}
              name="star"
              size={18}
              color="#C7C7C7"
              style={{ marginRight: 3 }}
            />
          ))}
        </View>
      </View>
      <View style={styles.reviewTextView}>
        <Text style={styles.reviewText}>"{reviewTextMessage}"</Text>
      </View>
      <View style={{ marginTop: 5 }}>
        <Text style={styles.reviewTimeText}>{reviewTime}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
  },
  reviewHeadingView: {
    backgroundColor: "#4267B2",
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignSelf: "flex-start",
    borderRadius: 3,
  },
  reviewHeadingText: {
    color: "#fff",
    fontWeight: "500",
  },
  reviewTextView: {
    marginTop: 10,
  },
  reviewText: {
    fontSize: boxSize / 30,
  },
  reviewTimeText: {
    color: "#B1B1B1",
    fontWeight: "bold",
  },
});

export default GivenReviewBoxComponent;

import { FontAwesome } from "@expo/vector-icons";
import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  onRatingChange: (rating: number) => void;
  initialRating?: number;
  backButtonPressed: boolean; // Add prop to indicate if the back button is pressed
}

const FiveStarComponent: React.FC<Props> = ({ onRatingChange, initialRating = 0, backButtonPressed }) => {
  const [rating, setRating] = useState<number>(initialRating);

  useEffect(() => {
    setRating(initialRating);
    if (backButtonPressed) {
      // Reset rating to 0 when the back button is pressed
      setRating(0);
    }
  }, [initialRating, backButtonPressed]);

  const handleStarPress = (starCount: number) => {
    setRating(starCount);
    onRatingChange(starCount);
  };

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((starCount) => (
        <TouchableOpacity
          key={starCount}
          onPress={() => handleStarPress(starCount)}
          activeOpacity={0.7}
          style={styles.starContainer}
        >
          <FontAwesome
            name="star"
            size={30}
            color={starCount <= rating ? "#FDC100" : "#C7C7C7"}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  starContainer: {
    marginHorizontal: 3,
  },
});

export default FiveStarComponent;

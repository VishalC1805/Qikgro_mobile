import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Colors from "../constants/Colors";

interface ReadMoreTextProps {
  value: string;
  charactersToShow: number;
}

const ReadMoreText: React.FC<ReadMoreTextProps> = ({
  value,
  charactersToShow,
}) => {
  const [showFullText, setShowFullText] = useState(false);

  const toggleReadMore = () => {
    setShowFullText(!showFullText);
  };

  const displayText = showFullText
    ? value
    : `${value.slice(0, charactersToShow)}...`;

  return (
    <View>
      <Text style={styles.text}>{displayText}</Text>
      {value.length > charactersToShow && (
        <TouchableOpacity onPress={toggleReadMore} style={{ width: 70 }}>
          <Text style={styles.readMore}>
            {showFullText ? "Read Less" : "Read More"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  readMore: {
    color: Colors.primary,
    marginTop: 5,
  },
});

export default ReadMoreText;

import React from "react";
import { featureNewsInterface } from "../screens/tabScreens/Explores.screen";
import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";
interface FeatureNewsInterface {
  featureNewsData: featureNewsInterface;
  index: number;
}
const FeatureNews: React.FC<FeatureNewsInterface> = ({
  featureNewsData,
  index,
}) => {
  return (
    <TouchableOpacity style={styles.featureCardContainer}>
      <View style={styles.featureCardContent}>
        {index % 2 === 0 ? (
          <>
            <View style={styles.featureImageContainer}>
              <Image
                source={
                  featureNewsData.picture
                    ? { uri: featureNewsData.picture.img_url }
                    : require("../assets/QG-logo1.png")
                }
                style={styles.featureImage}
              />
            </View>

            <View style={styles.featureTextContainer}>
              <Text style={styles.featureHeadingText}>
                {featureNewsData.title}
              </Text>
              <Text style={styles.featureDescriptionText}>
                {featureNewsData.content.substring(0, 140)}
                <TouchableOpacity>
                  <Text style={styles.featureClickableText}>Read more ...</Text>
                </TouchableOpacity>
              </Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureHeadingText}>
                {featureNewsData.title}
              </Text>
              <Text style={styles.featureDescriptionText}>
                {featureNewsData.content.substring(0, 140)}
                <TouchableOpacity>
                  <Text style={styles.featureClickableText}>Read more ...</Text>
                </TouchableOpacity>
              </Text>
            </View>
            <View style={styles.featureImageContainer}>
              <Image
                source={
                  featureNewsData.picture
                    ? { uri: featureNewsData.picture.img_url }
                    : require("../assets/QG-logo1.png")
                }
                style={styles.featureImage}
              />
            </View>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  featureCardContainer: {
    marginTop: 10,
    padding: 0, //10
    borderRadius: 18,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 5,
    borderColor: "#999",
    borderWidth: 1,
    borderStyle: "solid",
  },
  featureCardContent: {
    marginTop: 10,
    flexDirection: "row", // Align image and text side by side
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  featureImageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 0, // Adds spacing between image and text 10
  },
  featureImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
    resizeMode: "contain",
  },
  featureTextContainer: {
    flex: 1,
    padding: 10, //10
  },
  featureHeadingText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 0, //5
    color: "#4267B2",
  },
  featureDescriptionText: {
    fontSize: 12,
    color: "#333",
  },
  featureClickableText: {
    color: "blue",
    marginTop: 1,
    fontSize: 10,
    fontWeight: "bold",
    textDecorationLine: "underline", // To make it look like a clickable link
  },
});

export default FeatureNews;

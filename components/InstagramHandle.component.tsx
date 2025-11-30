import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from "react-native";
import Colors from "../constants/Colors";
import Feather from "react-native-vector-icons/Feather";
import { SocialMediaIcons } from "../model/SocialMedia";

interface InstagramLinkProps {
  instagramHandle: string;
}

const InstagramLink: React.FC<InstagramLinkProps> = ({ instagramHandle }) => {
  const instagramLink = `https://www.instagram.com/${instagramHandle}/`;

  const handleInstagramLink = () => {
    Linking.openURL(instagramLink);
  };

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View>
        <Image
          source={{
            uri: SocialMediaIcons.instagram,
          }}
          style={{ height: 29, width: 29, marginTop: 6, marginRight: 10 }}
        />
      </View>
      <TouchableOpacity onPress={handleInstagramLink} activeOpacity={0.5}>
        <View style={styles.instagramLinkContainer}>
          <TouchableOpacity
            onPress={handleInstagramLink}
            style={{ flexDirection: "row" }}
            activeOpacity={0.5}>
            <Feather
              name="external-link"
              color={Colors.primary}
              size={18}
              style={{ marginRight: 5 }}
            />
          </TouchableOpacity>
          <Text style={styles.instagramLinkText}>{instagramLink}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  instagramLinkContainer: {
    backgroundColor: Colors.gray,
    borderRadius: 10,
    padding: 5,
    marginTop: 10,
    flexDirection: "row",
  },
  instagramLinkText: {
    color: Colors.primary,
    fontWeight: "bold",
  },
});

export default InstagramLink;

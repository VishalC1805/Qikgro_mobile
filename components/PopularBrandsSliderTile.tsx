import React, { useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  Image,
  ImageBackground,
  TouchableOpacity,
  Animated,
} from "react-native";
import { campaignsInterface } from "../screens/tabScreens/Explores.screen";
import { useNavigation } from "@react-navigation/native";
import { CampaignDetailScreenNavigationProp } from "../App";
import SkeletonPlaceHolder from "./SKeletonPlaceHolder";
import { AntDesign, Entypo, FontAwesome5 } from "@expo/vector-icons";
import ResponsiveText from "./ResponsiveText";
import _ from "lodash";

interface PopularBrandsSliderTileProps {
  campaign: campaignsInterface;
}

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const PopularBrandsSliderTile: React.FC<PopularBrandsSliderTileProps> = ({
  campaign,
}) => {
  const navigation = useNavigation<CampaignDetailScreenNavigationProp>();
  const loading = false;
  const truncateString = (text: string): string => {
    return _.truncate(text, {
      length: 25,
      omission: "...",
    });
  };

  const [isLiked, setIsLiked] = useState(false);

  const handleLikeBtnPressed = () => {
    setIsLiked(!isLiked);
  };
  const translateX = useRef(new Animated.Value(-width)).current;
  return (
    <>
      {loading ? (
        <>
          <View style={styles.brandCollabMainView}>
            <SkeletonPlaceHolder />
          </View>
          <View
            style={[
              styles.skeletonContainer,
              {
                height: 16,
                width: boxSize / 2.2,
                marginTop: 5,
                overflow: "hidden",
              },
            ]}>
            <SkeletonPlaceHolder />
          </View>
        </>
      ) : (
        <TouchableOpacity
          activeOpacity={1}
          onPress={() =>
            navigation.navigate("CampaignDetailScreen", { id: campaign.id })
          }>
          {/* onPress={() => navigation.navigate("campaignScreen")} */}
          <View style={styles.brandCollabMainView}>
            <ImageBackground
              source={
                campaign.campaign_picture
                  ? { uri: campaign.campaign_picture.img_url } // Remote URL (object with uri)
                  : require("../assets/QG-logo1.png") // Local image
              }
              style={styles.campaignTileBackgroundImage}>
              <View
                style={{ justifyContent: "flex-end", flexDirection: "row" }}>
                <View style={styles.liveSectionView}>
                  <View
                    style={[
                      styles.liveIndicatorCircle,
                      { backgroundColor: "#52AD60" },
                    ]}></View>
                  <View>
                    <Text style={styles.liveIndicatorText}>
                      {campaign.status}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.campaignDetailsView}>
                <View style={{ flexDirection: "row" }}>
                  <View style={styles.campaignBrandLogo}>
                    <Image
                      style={styles.brandLogoImage}
                      source={
                        campaign.marketer.company_logo
                          ? {
                              uri: campaign.marketer.company_logo.img_url,
                            }
                          : require("../assets/lamborghini.png")
                      }
                    />
                  </View>
                  <View style={{ marginLeft: 48 }}>
                    <Text style={styles.campaignBrandName}>
                      {campaign.marketer.brand_details.brand_name}
                    </Text>
                    <Text style={styles.campaignBrandNiche}>
                      {campaign.niches_category.niche_name}
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={styles.campaignTypeCircle}>
                    <FontAwesome5
                      name={
                        campaign.compensation_type.toLocaleLowerCase() ===
                        "paid"
                          ? "rupee-sign"
                          : "shopping-bag"
                      }
                      size={boxSize / 38}
                      color="#4267B2"
                    />
                  </View>
                  <View style={styles.campaignTypeCircle}>
                    <Image
                      style={styles.socialMediaIcon}
                      source={
                        campaign.platform === "instagram"
                          ? require("../assets/insta_color.png")
                          : campaign.platform === "youtube"
                          ? require("../assets/youtube.png")
                          : null
                      }
                    />
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default PopularBrandsSliderTile;

// const styles = StyleSheet.create({
//   container: {
//     width: boxSize / 1.5,
//     height: boxSize / 2.5,
//     borderRadius: 8,
//     overflow: "hidden",
//     backgroundColor: "#fff",
//   },
//   sliderTileImage: {
//     flex: 1,
//     resizeMode: "cover",
//   },
//   cardContainer: {
//     marginRight: 10,
//   },
//   // campaignName: {
//   //   fontSize: 12,
//   //   paddingHorizontal: 5,
//   //   backgroundColor: "rgba(10, 150, 255, 0.1)",
//   // },
// });
const styles = StyleSheet.create({
  brandCollabMainView: {
    width: boxSize / 1.8,
    height: boxSize / 2.2,
    borderRadius: 4,
    overflow: "hidden",
    marginRight: 6,
    backgroundColor: "#EEE",
  },
  campaignTileBackgroundImage: {
    flex: 1,
    resizeMode: "contain",
    borderWidth: 0.3,
    borderRadius: 4,
    overflow: "hidden",
  },
  liveSectionView: {
    width: boxSize / 7,
    height: boxSize / 20,
    borderRadius: 3,
    backgroundColor: "#fff",

    marginTop: 10,
    marginRight: 10,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  liveIndicatorCircle: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  liveIndicatorText: {
    fontSize: 11,
    color: "#111111",
  },
  campaignNameMainView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
    alignItems: "center",
  },
  campaignNameText: {
    color: "#4267B2",
    fontSize: 14,
  },
  campaignLikeShareView: {
    flexDirection: "row",
  },
  campaignDetailsView: {
    width: boxSize / 1.8,
    height: 50,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  campaignBrandLogo: {
    width: 35,
    height: 35,
    borderRadius: 20,
    position: "absolute",
    bottom: 25,
    left: 7,
  },
  brandLogoImage: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  campaignBrandName: {
    color: "#fff",
    fontSize: 13,
  },
  campaignBrandNiche: {
    color: "#fff",
    fontSize: 9,
  },
  campaignTypeCircle: {
    width: boxSize / 22,
    height: boxSize / 22,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  socialMediaIcon: {
    width: boxSize / 40,
    height: boxSize / 40,
  },

  skeletonContainer: {
    position: "relative",
    width: "100%",
    height: 360,
    backgroundColor: "#ccc", // $color-base
  },
  skeleton: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  gradient: {
    flex: 1,
    width: "100%",
  },
});

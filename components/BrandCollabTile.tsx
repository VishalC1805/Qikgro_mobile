import { AntDesign, Entypo, FontAwesome5 } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ImageBackground,
  Image,
  Animated,
} from "react-native";
import _ from "lodash";
import ResponsiveText from "./ResponsiveText";
import { campaignsInterface } from "../screens/tabScreens/Explores.screen";
import SkeletonPlaceHolder from "./SKeletonPlaceHolder";
import { useNavigation } from "@react-navigation/native";
import { CampaignDetailScreenNavigationProp } from "../App";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

interface BrandCollabTileProps {
  campaignData: campaignsInterface;
  loading: boolean;
}
const BrandCollabTile: React.FC<BrandCollabTileProps> = ({
  campaignData,
  loading,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const navigation = useNavigation<CampaignDetailScreenNavigationProp>();
  const handleLikeBtnPressed = () => {
    setIsLiked(!isLiked);
  };

  const truncateString = (text: string): string => {
    return _.truncate(text, {
      length: 25,
      omission: "...",
    });
  };
  const translateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateX, {
        toValue: width,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, [translateX]);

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
            navigation.navigate("CampaignDetailScreen", { id: campaignData.id })
          }>
          {/* onPress={() => navigation.navigate("campaignScreen")} */}
          <View style={styles.brandCollabMainView}>
            <ImageBackground
              source={
                campaignData.campaign_picture
                  ? { uri: campaignData.campaign_picture.img_url } // Remote URL (object with uri)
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
                      {campaignData.status}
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
                        campaignData.marketer.company_logo
                          ? {
                              uri: campaignData.marketer.company_logo.img_url,
                            }
                          : require("../assets/lamborghini.png")
                      }
                    />
                  </View>
                  <View style={{ marginLeft: 48 }}>
                    <Text style={styles.campaignBrandName}>
                      {campaignData.marketer.brand_details.brand_name}
                    </Text>
                    <Text style={styles.campaignBrandNiche}>
                      {campaignData.niches_category.niche_name}
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={styles.campaignTypeCircle}>
                    <FontAwesome5
                      name={
                        campaignData.compensation_type.toLocaleLowerCase() ===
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
                        campaignData.platform === "instagram"
                          ? require("../assets/insta_color.png")
                          : campaignData.platform === "youtube"
                          ? require("../assets/youtube.png")
                          : null
                      }
                    />
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>
          <View style={styles.campaignNameMainView}>
            <View>
              {/* <Text style={styles.campaignNameText}>Campaign Name</Text> */}
              <ResponsiveText size={12} style={styles.campaignNameText}>
                {truncateString(campaignData.campaign_name)}
              </ResponsiveText>
            </View>
            <View style={styles.campaignLikeShareView}>
              <TouchableOpacity onPress={handleLikeBtnPressed}>
                <AntDesign
                  style={{ marginRight: 7 }}
                  name={isLiked ? "heart" : "hearto"}
                  size={boxSize / 25}
                  color={isLiked ? "#fdc100" : "#4267B2"}
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Entypo name="share" size={boxSize / 25} color="#4267B2" />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default BrandCollabTile;

const styles = StyleSheet.create({
  brandCollabMainView: {
    width: boxSize / 2.2,
    height: boxSize / 2.2,
    borderRadius: 4,
    overflow: "hidden",
  },
  campaignTileBackgroundImage: {
    flex: 1,
    resizeMode: "cover",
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
    width: boxSize / 2.2,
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

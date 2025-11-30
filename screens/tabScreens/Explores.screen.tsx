import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  FlatList,
  StatusBar,
  RefreshControl,
  Alert,
} from "react-native";
import {
  AntDesign,
  FontAwesome,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import SliderTile from "../../components/SliderTile";
import BrandCollabTile from "../../components/BrandCollabTile";
import PopularBrandsSliderTile from "../../components/PopularBrandsSliderTile";
import SmallBusinessTile from "../../components/SmallBusinessTile";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import NotificationScreen from "./NotificationScreen";
import { Badge } from "react-native-paper";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { UserData } from "../SignIn.screen";
import CuratedCollabTile from "../../components/CuratedCollabTile";
import { CampaignDetailScreenNavigationProp } from "../../App";
import FeatureNews from "../../components/featureNewsCard";
import VideoItem from "../../components/videoPlayCard";

const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);

const sliderTilesData = [
  {
    iconName: "plane",
    iconSize: 24,
    text: "Travel",
    iconComponent: FontAwesome,
  },
  {
    iconName: "mobile1",
    iconSize: 24,
    text: "Technology",
    iconComponent: AntDesign,
  },
  {
    iconName: "rupee",
    iconSize: 24,
    text: "Finance",
    iconComponent: FontAwesome,
  },
  {
    iconName: "masks-theater",
    iconSize: 24,
    text: "Entertainment",
    iconComponent: FontAwesome6,
  },
  {
    iconName: "hanger",
    iconSize: 28,
    text: "Fashion",
    iconComponent: MaterialCommunityIcons,
  },
  {
    iconName: "cutlery",
    iconSize: 24,
    text: "Food &\nBeverages",
    iconComponent: FontAwesome,
  },
];

interface featureNewsNiche {
  id: number;
  niche_name: string;
}
interface cityInterface {
  id: number;
  location_title: string;
  location_description: string;
}
interface imageInterface {
  id: number;
  img_name: string;
  img_url: string;
}

export interface featureNewsInterface {
  id: number;
  content: string;
  title: string;
  gender: string;
  audience_Location_type: string;
  position: number;
  activeAt: string;
  endAt: string;
  niches: featureNewsNiche[];
  cities: cityInterface[];
  picture: imageInterface;
}

export interface campaignsInterface {
  id: number;
  campaign_name: string;
  platform: string;
  status: string;
  is_active_at: string | null;
  compensation_type: string;
  marketer: {
    id: number;
    brand_details: {
      id: number;
      brand_name: string;
    };
    company_logo: imageInterface | null;
  };
  niches_category: {
    id: number;
    niche_name: string;
  };
  campaign_picture: imageInterface | null;
}

const beforeLoadingInitialData: campaignsInterface[] = [
  {
    id: 1,
    campaign_name: "",
    platform: "",
    status: "",
    is_active_at: "",
    compensation_type: "",
    marketer: {
      id: 1,
      brand_details: {
        id: 1,
        brand_name: "",
      },
      company_logo: null,
    },
    niches_category: {
      id: 1,
      niche_name: "",
    },
    campaign_picture: null,
  },
  {
    id: 1,
    campaign_name: "",
    platform: "",
    status: "",
    is_active_at: "",
    compensation_type: "",
    marketer: {
      id: 1,
      brand_details: {
        id: 1,
        brand_name: "",
      },
      company_logo: null,
    },
    niches_category: {
      id: 1,
      niche_name: "",
    },
    campaign_picture: null,
  },
];

export interface videoListInterface {
  videoUrl: string;
  thumbnailUrl: string;
}

const videoList: videoListInterface[] = [
  {
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl:
      "https://via.placeholder.com/300x200.png?text=JavaScript+Basics",
  },
  {
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnailUrl:
      "https://via.placeholder.com/300x200.png?text=React+Native+Introduction",
  },
  {
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnailUrl:
      "https://via.placeholder.com/300x200.png?text=Advanced+JavaScript",
  },
  {
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl:
      "https://via.placeholder.com/300x200.png?text=Understanding+APIs",
  },
];

const ExploreScreen = () => {
  const navigation = useNavigation();
  const screenNavigation = useNavigation<CampaignDetailScreenNavigationProp>();
  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };
  const [user, setUser] = useState<UserData | null>(null);
  const [firstRowCampaigns, setFirstRowCampaigns] = useState<
    campaignsInterface[]
  >(beforeLoadingInitialData);
  const [secondRowCampaigns, setSecondRowCampaigns] = useState<
    campaignsInterface[]
  >(beforeLoadingInitialData);

  const [smallCampaignData, setSmallCampaignData] =
    useState<campaignsInterface[]>();
  const [curatedCollabCampaign, setCuratedCollabCampaign] =
    useState<campaignsInterface[]>();
  const [popularBrandCampaign, setPopularBrandCampaign] = useState<
    campaignsInterface[]
  >(beforeLoadingInitialData);
  const [featureNews, setFeatureNews] = useState<featureNewsInterface[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  const getUserData = async (): Promise<UserData | null> => {
    try {
      const jsonValue = await SecureStore.getItemAsync("userData");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error retrieving user data:", error);
      return null;
    }
  };

  const fetchBrandCollab = async (access_token: string) => {
    const campaignsDataApiEndPoint = `${API_HOSTNAME}/mobile/campaigns`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      const { data } = await axios.get(campaignsDataApiEndPoint, config);
      splitArray(data.filteredCampaignData);
    } catch (error: any) {}
  };

  const fetchDealsForSmallBusinesses = async (access_token: string) => {
    const smallCampaignDataApi = `${API_HOSTNAME}/mobile/small_campaigns`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };

    try {
      const { data } = await axios.get(smallCampaignDataApi, config);
      setSmallCampaignData(data.filteredCampaignData);
    } catch (error) {}
  };
  const fetchCuratedCollab = async (access_token: string) => {
    const curatedCampaignDataApi = `${API_HOSTNAME}/mobile/curated_collab`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };

    try {
      const { data } = await axios.get(curatedCampaignDataApi, config);
      setCuratedCollabCampaign(data.filteredCampaignData);
    } catch (error) {}
  };

  const fetchFeatureNews = async (access_token: string) => {
    const featureNewsDataApi = `${API_HOSTNAME}/mobile/feature_news`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      const { data } = await axios.get(featureNewsDataApi, config);
      setFeatureNews(data);
    } catch (error: any) {}
  };

  const fetchPopularBrandsCampaigns = async (access_token: string) => {
    const PopularBrandsCampaignApi = `${API_HOSTNAME}/mobile/popular_brand_campaign`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      const { data } = await axios.get(PopularBrandsCampaignApi, config);
      setPopularBrandCampaign(data.filteredCampaignData);
    } catch (error) {}
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getUserData();
        if (data) {
          fetchBrandCollab(data.token.access_token);
          fetchDealsForSmallBusinesses(data.token.access_token);
          fetchCuratedCollab(data.token.access_token);
          fetchFeatureNews(data.token.access_token);
          fetchPopularBrandsCampaigns(data.token.access_token);
          setUser(data);
          setRefreshing(false);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, [refreshing]);

  const splitArray = (arr: campaignsInterface[]) => {
    const length = arr.length;
    const mid = Math.ceil(length / 2);
    const firstHalf = arr.slice(0, mid);
    const secondHalf = arr.slice(mid);
    setLoading(false);
    setFirstRowCampaigns(firstHalf);
    setSecondRowCampaigns(secondHalf);
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(!refreshing);
  }, [user]);

  const handlePress = (text: string) => {
    Alert.alert(`You clicked on: ${text}`);
  };

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#fdc100"]}
        />
      }>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.hamburgerIcon} onPress={openDrawer}>
          <MaterialIcons name="menu" size={32} color="#fff" />
        </TouchableOpacity>
        <View style={styles.welcomeNote}>
          <Text style={styles.welcomeText}>
            Namastey, {`${user?.user.first_name}`}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.notificationBellSection}
          onPress={() =>
            navigation.navigate(
              "notificationScreen" as keyof typeof NotificationScreen
            )
          }>
          <FontAwesome name="bell" size={24} color="#fdc100" />
          <View style={styles.badgeContainer}>
            {/* <Badge size={15}>3</Badge>
 
            */}

            {/* Add Badge with api response */}
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalSliderMenu}
        contentContainerStyle={{ justifyContent: "space-between" }}
        data={sliderTilesData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <SliderTile
              text={item.text}
              iconName={item.iconName}
              iconSize={26}
              iconComponent={item.iconComponent}
            />
          </View>
        )}
      />

      {/* Brand Collabs  */}

      <View style={{ marginTop: 15 }}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text style={styles.headingText}>Brand Collab</Text>
          </View>
          <View>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => screenNavigation.navigate("campaignScreen")}>
              <View style={styles.yellowArrowIndicator}>
                <AntDesign name="arrowright" size={18} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          contentContainerStyle={styles.scrollViewContent}>
          {/* Render the first row */}
          <View>
            <View style={styles.rowContainer}>
              {firstRowCampaigns.map((item, index) => (
                <View key={index} style={styles.tileContainer}>
                  <BrandCollabTile campaignData={item} loading={loading} />
                </View>
              ))}
            </View>

            {/* Render the second row */}
            <View style={[styles.rowContainer, { marginTop: 15 }]}>
              {secondRowCampaigns.map((item, index) => (
                <View key={index} style={styles.tileContainer}>
                  <BrandCollabTile campaignData={item} loading={loading} />
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Top Deals From Popular Brands */}

      <View style={{ marginTop: 20 }}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text style={styles.headingText}>
              Top Deals From Popular Brands
            </Text>
          </View>
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <ImageBackground
            resizeMode="cover"
            style={styles.popularBrandsBannerView}
            source={require("../../assets/carBanner.jpg")}>
            <View style={{ position: "absolute", bottom: 10 }}>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={popularBrandCampaign}
                renderItem={({ item, index }) => (
                  <PopularBrandsSliderTile campaign={item} />
                )}
                keyExtractor={(item, index) => index.toString()}
              />
            </View>
          </ImageBackground>
        </View>
      </View>

      {/* Deals from small Businesses */}

      <View style={{ marginTop: 20 }}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text style={styles.headingText}>Deal From Small Businesses</Text>
          </View>
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <FlatList
            data={smallCampaignData}
            numColumns={3}
            renderItem={({ item }) => <SmallBusinessTile campaign={item} />}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatListContent}
          />
        </View>
      </View>

      {/* curated Collabs for you  */}

      <View style={{ marginTop: 20 }}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text style={styles.headingText}>Curated Collabs</Text>
          </View>
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <FlatList
            data={curatedCollabCampaign}
            numColumns={2}
            renderItem={({ item }) => <CuratedCollabTile campaign={item} />}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatListContent}
          />
        </View>
      </View>

      {/* Pro tips */}

      <View style={{ marginTop: 0 }}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text style={styles.headingText}>Pro Tips</Text>
          </View>
        </View>
        <View style={{ marginTop: 20 }}>
          <View style={{ flex: 1, marginTop: 10 }}>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={videoList}
              renderItem={({ item }) => <VideoItem videoDetails={item} />}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </View>
      </View>

      {/* featured news */}
      <View style={styles.featureCardContainer}>
        <View style={styles.brandCollabHeadingView}>
          <View>
            <Text
              style={[
                styles.headingText,
                {
                  marginBottom: 10,
                },
              ]}>
              Feature News
            </Text>
          </View>
        </View>
        <FlatList
          data={featureNews}
          renderItem={({ item, index }) => (
            <FeatureNews featureNewsData={item} index={index} />
          )}
        />
      </View>
    </ScrollView>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#4267B2",
    flexDirection: "row",
  },
  hamburgerIcon: {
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
  notificationBellSection: {
    flex: 0.1,
    padding: 12,
    justifyContent: "center",
  },
  welcomeText: {
    color: "#fff",
    fontSize: 18,
  },
  horizontalSliderMenu: {
    flexDirection: "row",
    marginTop: 20,
  },
  brandCollabHeadingView: {
    flexDirection: "row",
    paddingHorizontal: 12,
    justifyContent: "space-between",
  },
  headingText: {
    color: "#4267B2",
    fontSize: 20,
    fontWeight: "500",
  },
  yellowArrowIndicator: {
    width: 30,
    height: 30,
    // backgroundColor: "#FDC100",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollViewContent: {
    flexDirection: "row",
    marginTop: 15,
    marginLeft: 12,
  },
  rowContainer: {
    flexDirection: "row",
  },
  tileContainer: {
    marginRight: 15,
  },
  popularBrandsBannerView: {
    flex: 1,
    height: boxSize / 1.1,
  },

  flatListContent: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  badgeContainer: {
    position: "absolute",
    top: 15,
    right: 36,
  },

  sliderTileImage: {
    flex: 1,
    resizeMode: "cover",
  },
  featureCardContainer: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  featureCardContent: {
    marginTop: 10,
    flexDirection: "row", // Align image and text side by side
    justifyContent: "space-between",
    alignItems: "center",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 10,
    borderStyle: "solid",
    width: "100%",
  },
  featureImageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 10, // Adds spacing between image and text
  },
  featureImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
    resizeMode: "contain",
  },
  featureTextContainer: {
    flex: 1,
    padding: 10,
  },
  featureHeadingText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#4267B2",
  },
  featureDescriptionText: {
    fontSize: 12,
    color: "#333",
  },
  featureClickableText: {
    color: "blue",
    fontSize: 10,
    fontWeight: "bold",
    textDecorationLine: "underline", // To make it look like a clickable link
  },
});

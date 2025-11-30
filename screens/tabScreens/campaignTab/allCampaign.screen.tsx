import { AntDesign } from "@expo/vector-icons";
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { useCallback, useEffect, useState } from "react";
import { UserData } from "../../SignIn.screen";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import CampaignCardComponent from "../../../components/CampaignCardComponent";
import CampaignPlatformTiles from "../../../components/CampaignPlatformTiles";
import { getUserData } from "../../../utils/logindDetails.utils";

type AntDesignIconName = keyof typeof AntDesign.glyphMap;
const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
const campaignPlatformData = [
  {
    platformName: "All",
    campaignCount: 62,
    platformIcon: "",
    selected: false,
  },
  {
    platformName: "Instagram",
    campaignCount: 32,
    platformIcon: "instagram",
    selected: true,
  },
  {
    platformName: "Youtube",
    campaignCount: 30,
    platformIcon: "youtube",
    selected: false,
  },
];

export interface allCampaignInterface {
  id: number;
  campaign_name: string;
  platform: string;
  compensation_type: string;
  status: string;
  is_active_at: string | null;
  niches_category: {
    id: number;
    niche_name: string;
  };
  campaign_picture: {
    id: number;
    img_name: string;
    img_url: string;
  };
  number_of_influencer: {
    id: number;
    influencer_count_title: string;
  };
  locations: {
    id: number;
    location_title: string;
    location_description: string;
  }[];
  campaign_event_dates: {
    application_start_date: string;
    approve_influencer_last_date: string;
  };
}

const AllCampaigns = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [campaigns, setCampaigns] = useState<allCampaignInterface[]>([]);
  const [page, setPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [isListInitialized, setIsListInitialized] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const fetchCampaignData = async (
    access_token: string,
    pageNumber: number
  ) => {
    setIsFetchingMore(true);
    const campaignDataApiEndPoint = `${API_HOSTNAME}/mobile/all-campaigns?page=${pageNumber}`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      setLoading(true);
      const { data } = await axios.get(campaignDataApiEndPoint, config);

      if (data.campaignDetails.length === 0) {
        setIsFetchingMore(false);
        return;
      }

      if (pageNumber === 1) {
        setCampaigns(data.campaignDetails);
      } else {
        setCampaigns((prevCampaigns) => [
          ...prevCampaigns,
          ...data.campaignDetails,
        ]);
      }

      setLastPage(data.pagination.lastPage);
    } catch (error) {
      console.error("Error fetching campaign data:", error);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchCampaignData(data.token.access_token, 1);
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setRefreshing(false);
      }
    };
    fetchData();
  }, [refreshing]);

  const handleLoadMore = () => {
    if (!isFetchingMore && page <= lastPage && isListInitialized) {
      setPage((prevPage) => prevPage + 1);
      if (user) {
        fetchCampaignData(user.token.access_token, page);
      }
    }
  };

  const onListContentSizeChange = () => {
    setIsListInitialized(true);
  };
  const onRefresh = useCallback(async () => {
    setRefreshing(!refreshing);
  }, [user]);

  return (
    <SafeAreaView style={styles.fullPage}>
      <FlatList
        data={campaigns}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#fdc100"]}
          />
        }
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CampaignCardComponent campaignData={item} />}
        ListHeaderComponent={
          <View style={styles.platformContainer}>
            {campaignPlatformData.map((platform, index) => (
              <CampaignPlatformTiles
                key={index}
                platformName={platform.platformName}
                campaignCount={platform.campaignCount}
                platformIcon={platform.platformIcon as AntDesignIconName}
                selected={platform.selected}
              />
            ))}
          </View>
        }
        ListFooterComponent={
          isFetchingMore ? <ActivityIndicator size="large" /> : null
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        onContentSizeChange={onListContentSizeChange}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  fullPage: {
    height: boxSize * 1.7,
    marginBottom: 20,
  },
  platformContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 10,
  },
});

export default AllCampaigns;

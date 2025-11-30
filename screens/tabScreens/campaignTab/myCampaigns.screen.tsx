import { AntDesign } from "@expo/vector-icons";
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
} from "react-native";
import { useCallback, useEffect, useState } from "react";
import { UserData } from "../../SignIn.screen";
import { API_HOSTNAME } from "@env";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import CampaignCardComponent from "../../../components/CampaignCardComponent";
import CampaignStatusTile from "../../../components/CampaignStatusTile";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
export interface CampaignStatusDataInterface {
  campaignCount: number;
  campaignStatus: string;
  selected: boolean;
}

const campaignStatusData: CampaignStatusDataInterface[] = [
  {
    campaignStatus: "all",
    campaignCount: 0,
    selected: true,
  },
  {
    campaignStatus: "applied",
    campaignCount: 0,
    selected: false,
  },
  {
    campaignStatus: "selected",
    campaignCount: 0,
    selected: false,
  },
  {
    campaignStatus: "rejected",
    campaignCount: 0,
    selected: false,
  },
  {
    campaignStatus: "hired",
    campaignCount: 0,
    selected: false,
  },
  {
    campaignStatus: "completed",
    campaignCount: 0,
    selected: false,
  },
];

export interface myCampaignInterface {
  id: number;
  status: string;
  campaign: {
    id: number;
    campaign_name: string;
    instagram_handle: string;
    platform: string;
    compensation_type: string;
    status: string;
    is_active_at: null;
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
    campaign_event_dates: {
      application_start_date: string;
      approve_influencer_last_date: string;
    };
    locations: {
      id: number;
      location_title: string;
      location_description: string;
    }[];
  };
}

const MyCampaigns = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [myCampaignData, setMyCampaignData] = useState<myCampaignInterface[]>(
    []
  );
  const [campaignNav, setCampaignNav] =
    useState<CampaignStatusDataInterface[]>(campaignStatusData);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastPage, setLastPage] = useState(0);
  const [campaignStatus, setCampaignStatus] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [isListInitialized, setIsListInitialized] = useState<boolean>(false);

  const getUserData = async (): Promise<UserData | null> => {
    try {
      const jsonValue = await SecureStore.getItemAsync("userData");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error retrieving user data:", error);
      return null;
    }
  };

  const updateCampaignNav = async (value: {
    all: number;
    applied: number;
    selected: number;
    hired: number;
    completed: number;
    rejected: number;
  }) => {
    return campaignNav.map((status) => ({
      ...status,
      campaignCount:
        value[status.campaignStatus.toLowerCase() as keyof typeof value],
    }));
  };

  const fetchCampaignData = async (access_token: string) => {
    setLoading(true);
    const campaignDataApiEndPoint = `${API_HOSTNAME}/mobile/my-campaigns?status=${campaignStatus}&page=${page}`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      const { data } = await axios.get(campaignDataApiEndPoint, config);
      if (data.collabsData.length === 0) {
        return;
      }
      if (page === 1) {
        setMyCampaignData(() => {
          return data.collabsData;
        });
        const dataNav = await updateCampaignNav(
          data.navCampaignCollaborationStatusCode
        );
        setCampaignNav(dataNav);
      } else {
        setMyCampaignData((prevCollabs) => ({
          ...prevCollabs,
          ...data.collabsData,
        }));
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
          fetchCampaignData(data.token.access_token);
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

  useEffect(() => {
    if (user) {
      fetchCampaignData(user.token.access_token);
    }
  }, [campaignStatus]);

  const handleSelectStatus = (status: string) => {
    const updatedData = campaignStatusData.map((obj) =>
      obj.campaignStatus === status
        ? { ...obj, selected: true }
        : { ...obj, selected: false }
    );
    setCampaignStatus(status);
    setMyCampaignData([]);
    setCampaignNav(updatedData);
    setPage(1);
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true); // Set refreshing state
  }, []);

  const handleLoadMore = () => {
    if (!isFetchingMore && page < lastPage && isListInitialized) {
      setIsFetchingMore(true);
      setPage((prevPage) => prevPage + 1);
      if (user) {
        fetchCampaignData(user.token.access_token);
      }
    }
  };

  const onListContentSizeChange = () => {
    setIsListInitialized(true);
  };
  return (
    <SafeAreaView style={styles.fullPage}>
      <FlatList
        data={myCampaignData}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#fdc100"]}
          />
        }
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CampaignCardComponent campaignData={item.campaign} />
        )}
        ListHeaderComponent={
          <ScrollView
            horizontal // Enable horizontal scrolling
            showsHorizontalScrollIndicator={false} // Optional: hides the scroll indicator
            contentContainerStyle={styles.scrollContainer} // Apply styles to the scroll container
          >
            {campaignNav.map((status, index) => (
              <CampaignStatusTile
                key={index}
                handleSelectStatus={handleSelectStatus}
                campaignStatus={status}
              />
            ))}
          </ScrollView>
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
    flex: 1,
    height: boxSize * 1.7,
    marginBottom: 20,
  },
  scrollContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
});

export default MyCampaigns;

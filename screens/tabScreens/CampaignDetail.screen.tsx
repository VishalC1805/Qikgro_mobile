import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StatusBar,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import Colors from "../../constants/Colors";
import { SocialMediaIcons } from "../../model/SocialMedia";
import { RouteProp } from "@react-navigation/native";
// import { DetailedCampaign } from "../../model/DetailedCampaign";
import ReadMoreText from "../../components/ReadMore.component";
import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";
import ProductCard from "../../components/ProductCard.component";
import Compensation_Type from "../../components/Compensation_Type.component";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import IonIcons from "react-native-vector-icons/Ionicons";
import InstagramLink from "../../components/InstagramHandle.component";
import Feather from "react-native-vector-icons/Feather";
import { API_HOSTNAME } from "@env";
import { UserData } from "../SignIn.screen";
import * as SecureStore from "expo-secure-store";
import axios from "axios";
import { isDatePassed } from "../../utils/helpers/dateMethods";

interface CampaignDetailScreenProps {
  route: RouteProp<
    { CampaignDetailScreen: { id: number } },
    "CampaignDetailScreen"
  >;
  navigation: any;
}

interface productImage {
  id: number;
  img_name: string;
  img_url: string;
}

interface campaignDetailInterface {
  id: number;
  campaign_name: string;
  instagram_handle: string;
  platform: string;
  influencer_gender: string;
  compensation_type: string;
  campaign_description: string;
  created_at: string;
  campaign_product: {
    id: number;
    product_name: string;
    product_purchase_link: string;
    product_price: string;
    product_seeding: true;
    product_images: productImage[] | null;
  };
  youtube_deliverables: {
    shorts: number;
    dedicated_video: number;
    integrated_video: number;
  } | null;
  instagram_deliverables: {
    id: number;
    reels: number;
    story_with_link: number;
    video_post: number;
    static_post: number;
  } | null;
  niches_category: {
    id: number;
    niche_name: string;
    is_active: boolean;
  };
  campaign_event_dates: {
    event_id: number;
    application_start_date: string;
    approve_influencer_last_date: string;
    content_verification_date: string;
    post_on_social_media_end_day: string;
  };
  influencer_category: {
    id: number;
    category_title: string;
    category_description: string;
    is_active: boolean;
  };
  number_of_influencer: {
    id: number;
    influencer_count_title: string;
    is_active: boolean;
  };
  locations: {
    id: number;
    location_title: string;
    location_description: string;
    country: string;
    is_active: boolean;
  }[];
  languages: {
    id: number;
    language_name: string;
    is_active: boolean;
  }[];
  campaignUserAction: {
    applied: number;
    selected: number;
  };
}
const CampaignDetailScreen: React.FC<CampaignDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { id } = route.params;
  const [campaign, setCampaign] = useState<campaignDetailInterface | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const getUserData = async (): Promise<UserData | null> => {
    try {
      const jsonValue = await SecureStore.getItemAsync("userData");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error retrieving user data:", error);
      return null;
    }
  };

  const fetchCampaignById = async (access_token: string) => {
    const fetchCampaignByIdApi = `${API_HOSTNAME}/influencer_campaigns/campaign/${id}`;
    const config = {
      headers: {
        authorization: `Bearer ${access_token}`,
      },
    };
    try {
      setLoading(true);
      const { data } = await axios.get(fetchCampaignByIdApi, config);
      setCampaign(data);

      setLoading(false);
      chunkImageArray(data.campaign_product.product_images);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserData();
        if (data) {
          fetchCampaignById(data.token.access_token);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchData();
  }, [id]);

  const handlePlatform = (platform: string) => {

    switch (platform) {
      case "youtube":
        return (
          <Image
            source={{
              uri: SocialMediaIcons.youtube,
            }}
            style={styles.platformImage}
          />
        );
      case "instagram":
        return (
          <Image
            source={{
              uri: SocialMediaIcons.instagram,
            }}
            style={styles.platformImage}
          />
        );
      case "Facebook":
        return (
          <Image
            source={{
              uri: SocialMediaIcons.facebook,
            }}
            style={styles.platformImage}
          />
        );
      case "Twitter":
        return (
          <Image
            source={{
              uri: SocialMediaIcons.twitter,
            }}
            style={styles.platformImage}
          />
        );
    }
  };
  const handleDeliverables = (platform: string) => {
    switch (platform) {
      case "instagram":
        return (
          <>
            {campaign?.instagram_deliverables !== null ? (
              <View style={styles.deliverables}>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={{
                      uri: "https://www.clipartmax.com/png/middle/268-2689700_visualization-option-button-of-four-squares-icon-menu-square-icon.png",
                    }}
                    style={{ height: 20, width: 20 }}
                  />

                  <Text style={{ marginLeft: 18 }}>Post</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.instagram_deliverables.static_post}
                  </Text>
                </View>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={{
                      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcQvstADKTIHMfJWEXcO42NBomiIZC2JS4bXZEFtwPAw&s",
                    }}
                    style={{ height: 20, width: 20 }}
                  />

                  <Text style={{ marginLeft: 17 }}>Reels</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.instagram_deliverables.reels}
                  </Text>
                </View>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={{
                      uri: "data:image/jpeg;base64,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",
                    }}
                    style={{ height: 25, width: 25 }}
                  />

                  <Text style={{ marginLeft: 12 }}>Video</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.instagram_deliverables.video_post}
                  </Text>
                </View>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={{
                      uri: "data:image/png;base64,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",
                    }}
                    style={{ height: 25, width: 25 }}
                  />

                  <Text style={{ marginLeft: 12 }}>Story</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.instagram_deliverables.story_with_link}
                  </Text>
                </View>
              </View>
            ) : (
              ""
            )}
          </>
        );
      case "youtube":
        return (
          <>
            {campaign?.youtube_deliverables !== null ? (
              <View style={styles.deliverables}>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={require("../../assets/youtube-shorts-logo.png")}
                    style={{ height: 20, width: 20 }}
                  />

                  <Text style={{ marginLeft: 5 }}>Shorts</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.youtube_deliverables.shorts}
                  </Text>
                </View>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={require("../../assets/youtube-video-icon.png")}
                    style={{ height: 20, width: 20 }}
                  />

                  <Text style={{ marginLeft: 5 }}>Dedicated Video</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.youtube_deliverables.dedicated_video}
                  </Text>
                </View>
                <View style={styles.ItemDeliverable}>
                  <Image
                    source={require("../../assets/youtube-video-icon.png")}
                    style={{ height: 20, width: 20 }}
                  />

                  <Text style={{ marginLeft: 5 }}>Integrated Video</Text>
                  <Text style={styles.deliverablesValueText}>
                    {campaign?.youtube_deliverables.integrated_video}
                  </Text>
                </View>
              </View>
            ) : (
              ""
            )}
          </>
        );
    }
  };

  const formatDate = (dateString: string) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
    } as Intl.DateTimeFormatOptions;
    const formattedDate = new Date(dateString).toLocaleDateString("en-US", {
      year: options.year,
      month: options.month,
      day: options.day,
    });
    return formattedDate;
  };

  const capitalizeFirstLetter = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handlePress = () => {
    navigation.navigate("contactUsScreen");
  };

  const instagramLink = `https://www.instagram.com/${campaign?.instagram_handle}/`;

  const handleInstagramLink = () => {
    Linking.openURL(instagramLink);
  };
  const [imageProductPair, setImageProductPair] = useState<productImage[][]>(
    []
  );
  const chunkImageArray = (array: productImage[]) => {
    const results = [];
    const chunkSize = 2;
    for (let i = 0; i < array.length; i += chunkSize) {
      results.push(array.slice(i, i + chunkSize));
    }
    setImageProductPair(results);
  };

  const applyCampaignHandler = async (id: number) => {

    try {
      const data = await getUserData();
      if (data) {
        const applyCampaignApi = `${API_HOSTNAME}/influencer_campaigns/apply_campaign/${id}`;
        const config = {
          headers: {
            authorization: `Bearer ${data.token.access_token}`,
          },
        };
        const response = await axios.post(applyCampaignApi, {}, config);

      }
    } catch (error: any) {
      console.log(error);
    }
  };
  const applyCampaignHandler2 = async (id: number) => {
    try {
      const data = await getUserData();
      if (data) {
        const applyCampaignApi = `${API_HOSTNAME}/influencer_campaigns/apply_campaign/${id}`;
        const config = {
          headers: {
            authorization: `Bearer ${data.token.access_token}`,
          },
        };
        const response = await axios.post(applyCampaignApi, {}, config);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      {loading ? (
        <View style={styles.screenCenter}>
          <Text>Loading...</Text>
        </View>
      ) : (
        <>
          {campaign !== null ? (
            <View style={{ backgroundColor: Colors.lightGray, height: "100%" }}>
              <StatusBar
                backgroundColor={Colors.lightGray}
                barStyle="dark-content"
              />
              <ScrollView>
                <View style={styles.container}>
                  {campaign.campaign_product.product_images !== null &&
                  campaign.campaign_product.product_images.length > 0 ? (
                    <Image
                      source={{
                        uri: campaign.campaign_product.product_images[0]
                          .img_url,
                      }}
                      style={styles.profileImage}
                    />
                  ) : (
                    <Image
                      source={require(`../../assets/QG-logo1.png`)}
                      style={styles.profileImage}
                    />
                  )}
                  <View style={{ flexDirection: "column" }}>
                    <Text style={styles.campaignName}>
                      {capitalizeFirstLetter(campaign.campaign_name)}
                    </Text>
                    <View style={styles.rootDetailContainer}>
                      {handlePlatform(campaign.platform)}
                      <View style={styles.detailContainer}>
                        <Text style={{ marginHorizontal: 4 }}> | </Text>
                        <Text>
                          {campaign.number_of_influencer.influencer_count_title}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View>
                  <View style={styles.body}>
                    <Text
                      style={{
                        fontWeight: "500",
                        fontSize: 18,
                        marginVertical: 15,
                      }}>
                      Campaign Duration
                    </Text>
                    <View style={{ flexDirection: "row" }}>
                      <AntDesign
                        name="calendar"
                        size={15}
                        color={Colors.primary}
                        style={{ marginVertical: 8, marginRight: 5 }}
                      />
                      <Text
                        style={{
                          fontWeight: "500",
                          fontSize: 15,
                          marginVertical: 7,
                        }}>
                        {formatDate(
                          campaign.campaign_event_dates.application_start_date
                        )}{" "}
                        -{" "}
                        {formatDate(
                          campaign.campaign_event_dates
                            .approve_influencer_last_date
                        )}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.body}>
                    <Text
                      style={{
                        fontWeight: "500",
                        fontSize: 18,
                        marginTop: 18,
                      }}>
                      Deliverables
                    </Text>
                    <View>{handleDeliverables(campaign.platform)}</View>
                  </View>
                </View>
                {/* Influencer's Eligibility  */}
                <View style={styles.body}>
                  <Text
                    style={{
                      fontWeight: "500",
                      fontSize: 18,
                      marginVertical: 15,
                    }}>
                    Influencer's Eligibility
                  </Text>
                  <View style={styles.applicationCriteriaContainer}>
                    {capitalizeFirstLetter(campaign.influencer_gender) ===
                    "Female" ? (
                      <View style={styles.InfluencerEligibilityIcon}>
                        <Image
                          source={require(`../../assets/female-icon.png`)}
                          style={{
                            height: 20,
                            width: 20,
                          }}
                        />
                      </View>
                    ) : capitalizeFirstLetter(campaign.influencer_gender) ===
                      "Male" ? (
                      <View style={styles.InfluencerEligibilityIcon}>
                        <Image
                          source={require(`../../assets/male-icon.png`)}
                          style={{ height: 20, width: 20, marginRight: 15 }}
                        />
                      </View>
                    ) : (
                      <View style={styles.InfluencerEligibilityIcon}>
                        <Image
                          source={require(`../../assets/man-women.png`)}
                          style={{ height: 20, width: 20, marginRight: 15 }}
                        />
                      </View>
                    )}

                    <Text style={{ flex: 1, marginTop: 2 }}>
                      {capitalizeFirstLetter(campaign.influencer_gender)}
                    </Text>
                  </View>
                  <View style={styles.applicationCriteriaContainer}>
                    <MaterialIcons
                      name="groups"
                      size={20}
                      style={styles.InfluencerEligibilityIcon}
                      color={Colors.primary}
                    />

                    <Text style={{ flex: 1, marginTop: 2 }}>
                      {campaign.influencer_category.category_description}
                    </Text>
                  </View>
                  <View style={styles.applicationCriteriaContainer}>
                    <MaterialIcons
                      name="category"
                      size={20}
                      style={styles.InfluencerEligibilityIcon}
                      color={Colors.primary}
                    />

                    <Text style={{ flex: 1, marginTop: 2 }}>
                      {campaign.niches_category.niche_name}
                    </Text>
                  </View>
                  <View style={styles.applicationCriteriaContainer}>
                    <Fontisto
                      name="language"
                      size={20}
                      style={styles.InfluencerEligibilityIcon}
                      color={Colors.primary}
                    />

                    <Text style={{ flex: 1, marginTop: 2 }}>
                      {campaign.languages
                        .map((location, index) =>
                          index < 3 ? location.language_name : null
                        )
                        .filter(Boolean)
                        .join(", ")}
                    </Text>
                  </View>
                  <View style={styles.applicationCriteriaContainer}>
                    <IonIcons
                      name="location"
                      size={20}
                      style={styles.InfluencerEligibilityIcon}
                      color={Colors.primary}
                    />

                    <Text style={{ flex: 1, marginTop: 2 }}>
                      {campaign.locations
                        .map((location, index) =>
                          index < 3 ? location.location_title : null
                        )
                        .filter(Boolean)
                        .join(", ")}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.body,
                    { borderBottomWidth: 0, paddingBottom: 0, marginTop: 5 },
                  ]}>
                  <Text
                    style={{
                      fontWeight: "500",
                      fontSize: 18,
                      marginVertical: 5,
                    }}>
                    Product
                  </Text>

                  {campaign.campaign_product.product_images !== null &&
                  campaign.campaign_product.product_images.length > 0 ? (
                    <ProductCard
                      productLink={
                        campaign.campaign_product.product_purchase_link
                      }
                      productName={campaign.campaign_product.product_name}
                      image={
                        campaign.campaign_product.product_images[0].img_url
                      }
                      price={campaign.campaign_product.product_price}
                      seeding={campaign.campaign_product.product_seeding}
                    />
                  ) : (
                    <ProductCard
                      productLink={
                        campaign.campaign_product.product_purchase_link
                      }
                      productName={campaign.campaign_product.product_name}
                      image={
                        "https://www.tbsnews.net/sites/default/files/styles/big_3/public/images/2019/06/13/gold-fair_unb.jpg" // add qikgro logo image url
                      }
                      price={campaign.campaign_product.product_price}
                      seeding={campaign.campaign_product.product_seeding}
                    />
                  )}
                  <View
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                    }}>
                    {imageProductPair.map((pair, index) => (
                      <View
                        key={index}
                        style={{
                          flexDirection: "row",
                          width: "100%",
                        }}>
                        {pair.map((img, idx) => (
                          <View
                            key={idx}
                            style={{
                              width: "50%",
                              padding: 5,
                            }}>
                            <Image
                              source={{ uri: img.img_url }}
                              style={styles.ProductExtraImage}
                            />
                          </View>
                        ))}
                      </View>
                    ))}
                  </View>
                </View>

                <View style={[styles.body, { borderBottomWidth: 0 }]}>
                  <Text
                    style={{
                      fontWeight: "500",
                      fontSize: 18,
                      marginVertical: 15,
                    }}>
                    Payment Details
                  </Text>
                  <View>
                    <Compensation_Type
                      value={capitalizeFirstLetter(campaign.compensation_type)}
                    />
                  </View>
                </View>
                <View style={styles.body}>
                  <Text
                    style={{
                      fontWeight: "500",
                      fontSize: 18,
                      marginVertical: 15,
                    }}>
                    Campaign Description
                  </Text>
                  <View>
                    <ReadMoreText
                      value={campaign.campaign_description}
                      charactersToShow={100}
                    />
                  </View>
                  <View>
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}>
                      <View>
                        <Image
                          source={{
                            uri: SocialMediaIcons.instagram,
                          }}
                          style={{
                            height: 29,
                            width: 29,
                            marginTop: 6,
                            marginRight: 10,
                          }}
                        />
                      </View>
                      <TouchableOpacity
                        onPress={handleInstagramLink}
                        activeOpacity={0.5}>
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
                          <Text style={styles.instagramLinkText}>
                            {instagramLink}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                <View style={[styles.body, { borderBottomWidth: 0 }]}>
                  <Text
                    style={{
                      fontWeight: "500",
                      fontSize: 18,
                      marginTop: 20,
                      marginBottom: 10,
                    }}>
                    Help & Support
                  </Text>

                  <Text style={{ fontSize: 15, marginTop: 10 }}>
                    In case of any queries, contact us via the{" "}
                    <TouchableOpacity onPress={handlePress} activeOpacity={0.6}>
                      <Text style={{ fontSize: 15, color: Colors.primary }}>
                        'Help'
                      </Text>
                    </TouchableOpacity>{" "}
                    or refer to{" "}
                    <TouchableOpacity
                      onPress={() => navigation.navigate("FAQsScreen")}
                      activeOpacity={0.6}>
                      <Text style={{ fontSize: 15, color: Colors.primary }}>
                        FAQs
                      </Text>
                    </TouchableOpacity>
                  </Text>
                </View>
              </ScrollView>
              <View style={{ padding: 10 }}>
                {isDatePassed(
                  campaign.campaign_event_dates.approve_influencer_last_date
                ) ? (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => applyCampaignHandler2(campaign.id)}
                    style={[
                      styles.button,
                      { backgroundColor: Colors.primary },
                    ]}>
                    <Text style={[styles.buttonText, { color: "#fff" }]}>
                      Apply
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    disabled={true}
                    onPress={() => applyCampaignHandler(campaign.id)}
                    style={[styles.button, { backgroundColor: Colors.gray }]}>
                    <Text style={[styles.buttonText, { color: "#fff" }]}>
                      Application Closed
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ) : (
            <Text style={[styles.screenCenter, { color: "#fff" }]}>
              No campaign found
            </Text>
          )}
        </>
      )}
    </>
  );
};

export default CampaignDetailScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    marginHorizontal: 20,
    flex: 1,
    flexDirection: "row",
    borderBottomWidth: 0.25,
    borderBottomColor: Colors.gray,
    maxHeight: 120,
  },
  detailContainer: {
    marginTop: 5,
    flexDirection: "row",
  },
  platformImage: {
    height: 18,
    width: 18,
    marginTop: 5,
  },
  profileImage: { height: 80, width: 80, borderRadius: 200 },
  campaignName: {
    marginHorizontal: 20,
    fontWeight: "500",
    fontSize: 18,
  },
  rootDetailContainer: {
    marginLeft: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  body: {
    borderBottomWidth: 0.25,
    borderBottomColor: Colors.gray,
    marginHorizontal: 20,
    paddingBottom: 15,
  },
  applicationCriteriaContainer: {
    borderWidth: 0.5,
    borderColor: Colors.gray,
    margin: 5,
    paddingHorizontal: 7,
    height: 40,
    borderRadius: 5,
    flexDirection: "row",
    marginTop: 3,
    alignItems: "center",
  },
  button: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  deliverables: { flexWrap: "wrap" },
  ItemDeliverable: {
    width: "100%",
    flexDirection: "row",
    borderWidth: 0.5,
    padding: 10,
    borderColor: Colors.gray,
    borderRadius: 5,
    marginRight: 5,
    marginTop: 6,
    alignItems: "center",
  },
  deliverablesValueText: {
    flex: 1,
    textAlign: "right",
    marginRight: "5%",
  },
  InfluencerEligibilityIcon: {
    marginRight: 15,
    borderRightWidth: 0.25,
    borderRightColor: Colors.primary,
    paddingRight: 5,
  },
  ProductExtraImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 8,
    marginVertical: 5,
  },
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
  screenCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

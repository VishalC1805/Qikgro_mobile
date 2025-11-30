import React, { useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createDrawerNavigator,
  DrawerNavigationProp,
} from "@react-navigation/drawer";
import Toast from "react-native-toast-message";
import { PaperProvider } from "react-native-paper";

import SplashScreen from "./screens/Splash.screen";
import HomeScreen from "./screens/Homescreen";
import OnboardingScreen from "./screens/OnBoardingScreen";
import SignInScreen from "./screens/SignIn.screen";
import SignUpScreen from "./screens/SignUp.screen";
import ForgotPassword from "./screens/ForgotPassword.screen";
import Colors from "./constants/Colors";
import OTPScreen from "./screens/OTP.screen";
import EditProfileScreen from "./screens/tabScreens/EditProfile.screen";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";
import EditContactDetailScreen from "./screens/tabScreens/EditContactDetailScreen";
import ContactUsScreen from "./screens/tabScreens/ContactUs.screen";
import FAQsScreen from "./screens/tabScreens/FAQs.screen";
import CampaignDetailScreen from "./screens/tabScreens/CampaignDetail.screen";
import CampaignScreen from "./screens/tabScreens/Campaign.screen";
import NotificationScreen from "./screens/tabScreens/NotificationScreen";
import ResetPassword from "./screens/tabScreens/ResetPassword";
import EnterMobileNumber from "./screens/tabScreens/EnterMobileNumber";
import PersonalInformation from "./screens/tabScreens/PersonalInformation";
import { AntDesign } from "@expo/vector-icons";
import DrawerNavigator from "./components/DrawerNavigator";
import PriceCalculator from "./screens/tabScreens/PriceCalculator";
import SocialAccounts from "./screens/tabScreens/SocialAccounts";
import SavedAddress from "./screens/tabScreens/SavedAddress";
import TermsOfService from "./screens/tabScreens/TermsOfService";
import PrivacyPolicy from "./screens/tabScreens/PrivacyPolicy";
import PanDetails from "./screens/tabScreens/PanDetails";
import ReferEarnScreen from "./screens/tabScreens/ReferEarnScreen";
import TermsScreen from "./screens/tabScreens/TermsScreen";
import WithdrawScreen from "./screens/tabScreens/WithdrawScreen";
import ReviewUsScreen from "./screens/tabScreens/ReviewUsScreen";
import NotificationReviewScreen from "./screens/tabScreens/NotificationReviewScreen";
import GivenReviewScreen from "./screens/tabScreens/GivenReviewScreen";
import PricingScreen from "./screens/tabScreens/PricingScreen";
import YoutubePricingScreen from "./screens/tabScreens/YoutubePricingScreen";
import { FormDataProvider } from "./utils/context/formData";

type RootDrawerParamList = {
  Splash: undefined;
  OnboardingScreen: undefined;
  SignIn: undefined;
  home: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  otpScreen: undefined;
  editProfileScreen: undefined;
  editContactDetailScreen: undefined;
  contactUsScreen: undefined;
  FAQsScreen: undefined;
  CampaignDetailScreen: { id: number };
  campaignScreen: undefined;
  notificationScreen: undefined;
  resetPasswordScreen: undefined;
  enterMobileNumber: undefined;
  personalInformation: undefined;
  priceCalculator: undefined;
  socialAccounts: undefined;
  savedAddress: undefined;
  termsOfService: undefined;
  privacyPolicy: undefined;
  panDetails: undefined;
  referEarnScreen: undefined;
  termsScreen: undefined;
  withdrawScreen: undefined;
  reviewUsScreen: undefined;
  notificationReviewScreen: undefined;
  givenReviewScreen: undefined;
  pricingScreen: undefined;
  youtubePricingScreen: undefined;
};

const Drawer = createDrawerNavigator<RootDrawerParamList>();
export type CampaignDetailScreenNavigationProp =
  DrawerNavigationProp<RootDrawerParamList>;
const App: React.FC = () => {
  return (
    <FormDataProvider>
      <PaperProvider settings={{ rippleEffectEnabled: false }}>
        <NavigationContainer>
          <StatusBar
            backgroundColor="#4267B2" // Background color of the status bar
            barStyle="light-content" // Content style of the status bar (light or dark)
          />
          <Drawer.Navigator
            initialRouteName="Splash"
            drawerContent={(props) => <DrawerNavigator />}
            screenOptions={{}}
            backBehavior="history">
            <Drawer.Screen
              name="Splash"
              component={SplashScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="CampaignDetailScreen"
              component={CampaignDetailScreen}
              options={{
                title: "",
                headerStyle: {
                  backgroundColor: Colors.lightGray,
                },
                headerTitleAlign: "center",
                headerLeft: () => {
                  const navigation =
                    useNavigation<CampaignDetailScreenNavigationProp>();

                  return (
                    <FontAwesome
                      name="chevron-left"
                      size={17}
                      color={Colors.darkText}
                      style={{ marginLeft: 15 }}
                      onPress={() => navigation.goBack()}
                    />
                  );
                },
              }}
            />
            <Drawer.Screen
              name="OnboardingScreen"
              component={OnboardingScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="SignIn"
              component={SignInScreen}
              options={{ headerShown: false }}
            />

            <Drawer.Screen
              name="SignUp"
              component={SignUpScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="ForgotPassword"
              component={ForgotPassword}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="otpScreen"
              component={OTPScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="campaignScreen"
              component={CampaignScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="editProfileScreen"
              component={EditProfileScreen}
              options={{
                title: "Edit Profile",
                headerStyle: {
                  backgroundColor: Colors.background,
                },
                headerTitleAlign: "center",
                headerLeft: () => {
                  const navigation = useNavigation();

                  return (
                    <FontAwesome
                      name="chevron-left"
                      size={17}
                      color={Colors.darkText}
                      style={{ marginLeft: 15 }}
                      onPress={() => navigation.goBack()}
                    />
                  );
                },
              }}
            />
            <Drawer.Screen
              name="editContactDetailScreen"
              component={EditContactDetailScreen}
              options={{
                title: "Edit Contact Details",
                headerStyle: {
                  backgroundColor: Colors.background,
                },
                headerTitleAlign: "center",
                headerLeft: () => {
                  const navigation = useNavigation();

                  return (
                    <AntDesign
                      name="arrowleft"
                      size={25}
                      color="#4267B2"
                      style={{ marginLeft: 20 }}
                      onPress={() => navigation.goBack()}
                    />
                  );
                },
              }}
            />
            <Drawer.Screen
              name="contactUsScreen"
              component={ContactUsScreen}
              options={{
                title: "",
                headerStyle: {
                  backgroundColor: Colors.lightGray,
                },
                headerShown: false,
              }}
            />
            <Drawer.Screen
              name="FAQsScreen"
              component={FAQsScreen}
              options={{ headerShown: false }}
            />

            <Drawer.Screen
              name="notificationScreen"
              component={NotificationScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="resetPasswordScreen"
              component={ResetPassword}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="enterMobileNumber"
              component={EnterMobileNumber}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="personalInformation"
              component={PersonalInformation}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="priceCalculator"
              component={PriceCalculator}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="socialAccounts"
              component={SocialAccounts}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="savedAddress"
              component={SavedAddress}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="termsOfService"
              component={TermsOfService}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="privacyPolicy"
              component={PrivacyPolicy}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="panDetails"
              component={PanDetails}
              options={{
                title: "Enter PAN Details",
                headerStyle: {
                  backgroundColor: Colors.background,
                },
                headerTitleAlign: "center",
                headerLeft: () => {
                  const navigation = useNavigation();

                  return (
                    <AntDesign
                      name="arrowleft"
                      size={25}
                      color="#4267B2"
                      style={{ marginLeft: 20 }}
                      onPress={() => navigation.goBack()}
                    />
                  );
                },
              }}
            />
            <Drawer.Screen
              name="referEarnScreen"
              component={ReferEarnScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="termsScreen"
              component={TermsScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="withdrawScreen"
              component={WithdrawScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="reviewUsScreen"
              component={ReviewUsScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="notificationReviewScreen"
              component={NotificationReviewScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="givenReviewScreen"
              component={GivenReviewScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="pricingScreen"
              component={PricingScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="youtubePricingScreen"
              component={YoutubePricingScreen}
              options={{ headerShown: false }}
            />
          </Drawer.Navigator>
          <Toast />
        </NavigationContainer>
      </PaperProvider>
    </FormDataProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default App;

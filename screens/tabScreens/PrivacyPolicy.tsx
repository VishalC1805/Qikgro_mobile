import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";

const PrivacyPolicy: React.FC<{ navigation: any }> = ({ navigation }) => {
  const handlebackButtonPress = () => {
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        backgroundColor="#4267B2" // Background color of the status bar
        barStyle="light-content" // Content style of the status bar (light or dark)
      />
      <ScrollView>
        <TouchableOpacity>
          <AntDesign
            name="arrowleft"
            size={24}
            color="#4267B2"
            style={styles.backButton}
            onPress={handlebackButtonPress}
          />
        </TouchableOpacity>
        <Text style={styles.mainHeading}>Privacy Policy</Text>
        <Text style={styles.updateDateText}>Updated: April 29, 2024</Text>

        <View style={styles.mainContentView}>
          <Text style={styles.mainText}>
            QikGro ("we," "our," or "us") is committed to
            protecting your privacy. This Privacy Policy explains how your
            personal information is collected, used, and disclosed by QikGro. This Privacy Policy applies to our website, [Your
            Website URL] (the "Service"). By accessing or using our Service, you
            signify that you have read, understood, and agree to our collection,
            storage, use, and disclosure of your personal information as
            described in this Privacy Policy and any applicable terms and
            conditions.
          </Text>
          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Information We Collect</Text>
            <Text style={styles.mainText}>
              {"\u2022"}{" "}
              <Text style={{ fontWeight: "bold" }}>
                Information You Provide to Us:
              </Text>{" "}
              We collect information you provide directly to us. For example, we
              collect information when you create an account, fill out a form,
              or otherwise communicate with us.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"}{" "}
              <Text style={{ fontWeight: "bold" }}>
                Automatically Collected Information:
              </Text>{" "}
              When you access or use our Service, we automatically collect
              certain information, including:
            </Text>
            <Text style={[styles.mainText, { marginLeft: 20 }]}>
              {"\u2022"}{" "}
              <Text style={{ fontWeight: "500" }}>Log Information:</Text> We log
              information about your use of the Service, including the type of
              browser you use, access times, pages viewed, your IP address, and
              the page you visited before navigating to our Service.
            </Text>
            <Text style={[styles.mainText, { marginLeft: 20 }]}>
              {"\u2022"}{" "}
              <Text style={{ fontWeight: "500" }}>Device Information:</Text> We
              collect information about the computer or mobile device you use to
              access our Service, including the hardware model, operating system
              and version, unique device identifiers, and mobile network
              information.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"}{" "}
              <Text style={{ fontWeight: "bold" }}>
                Information Collected by Cookies and Other Tracking
                Technologies:
              </Text>{" "}
              We use various technologies to collect information, including
              cookies and web beacons. Cookies are small data files stored on
              your hard drive or in device memory that help us improve our
              Service and your experience. Web beacons are electronic images
              that may be used in our Service or emails and help deliver
              cookies, count visits, and understand usage and campaign
              effectiveness.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>How We Use Your Information</Text>
            <Text style={styles.mainText}>
              We use the information we collect to:
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Provide, maintain, and improve our Service;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Respond to your comments, questions, and requests;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Communicate with you about products, services, offers,
              promotions, and events offered by QikGro and others;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Monitor and analyze trends, usage, and activities in
              connection with our Service; and
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Detect, investigate, and prevent fraudulent
              transactions and other illegal activities and protect the rights
              and property of QikGro and others.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>
              Disclosure of Your Information
            </Text>
            <Text style={styles.mainText}>
              We may share your personal information as follows:
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} With vendors, consultants, and other service providers
              who need access to such information to carry out work on our
              behalf;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} In response to a request for information if we believe
              disclosure is in accordance with any applicable law, regulation,
              or legal process;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} If we believe your actions are inconsistent with our
              user agreements or policies, or to protect the rights, property,
              and safety of QikGro or others;
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} With your consent or at your direction.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Security</Text>
            <Text style={styles.mainText}>
              We take reasonable measures to help protect your personal
              information from loss, theft, misuse, and unauthorized access,
              disclosure, alteration, and destruction.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Your Choices</Text>
            <Text style={styles.mainText}>
              You may opt out of receiving promotional communications from us by
              following the instructions in those communications or by emailing
              us at [Your Contact Email]. If you opt out, we may still send you
              non-promotional communications, such as those about your account
              or our ongoing business relations.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Contact Us</Text>
            <Text style={styles.mainText}>
              If you have any questions about this Privacy Policy, please
              contact us at care@qikgro.com.
            </Text>
          </View>

          <View style={[styles.leftBorderView, { marginBottom: 100 }]}>
            <Text style={styles.headingText}>
              Changes to Our Privacy Policy
            </Text>
            <Text style={styles.mainText}>
              We may modify or update this Privacy Policy from time to time to
              reflect changes in our practices and services. If we make changes,
              we will notify you by revising the "Last Updated" date at the top
              of this Privacy Policy. We encourage you to review this Privacy
              Policy periodically for any updates.
            </Text>
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity activeOpacity={0.7} style={styles.maybeLaterButton}>
          <Text style={styles.maybeLaterText}>Maybe later</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} style={styles.iAgreeButton}>
          <Text style={styles.iAgreeText}>I Agree</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainHeading: {
    alignSelf: "center",
    fontSize: 23,
    fontWeight: "500",
    marginTop: 20,
  },
  backButton: {
    position: "absolute",
    top: 25,
    left: 20,
  },
  updateDateText: {
    color: "#4267B2",
    fontSize: 15,
    fontWeight: "500",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 15,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  logoImg: {
    flex: 1,
    width: 60,
    height: 60,
    position: "absolute",
    left: 100,
    top: 1,
  },
  mainContentView: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  mainText: {
    fontSize: 15,
    textAlign: "justify",
    lineHeight: 30,
  },
  headingText: {
    color: "#4267B2",
    fontSize: 18,
    fontWeight: "500",
  },
  leftBorderView: {
    marginTop: 30,
    borderLeftWidth: 4.5,
    borderLeftColor: "#4267B2",
    paddingLeft: 10,
  },
  footer: {
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 20,
    elevation: 20,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    textAlign: "center",
    fontSize: 16,
    color: "#333",
  },
  maybeLaterButton: {
    borderWidth: 1.5,
    padding: 10,
    borderColor: "#4267B2",
    flex: 0.48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  maybeLaterText: {
    color: "#4267B2",
    fontSize: 15,
    fontWeight: "500",
  },
  iAgreeButton: {
    backgroundColor: "#4267B2",
    padding: 10,
    flex: 0.48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  iAgreeText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
});

export default PrivacyPolicy;

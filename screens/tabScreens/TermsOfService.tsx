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

const TermsOfService: React.FC<{ navigation: any }> = ({ navigation }) => {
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
        <Text style={styles.mainHeading}>Terms of Service</Text>
        <Text style={styles.updateDateText}>Updated: April 29, 2024</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Image
            source={require("../../assets/logo.png")}
            resizeMode="contain"
            style={styles.logoImg}
          />
        </View>

        <View style={styles.mainContentView}>
          <Text style={styles.mainText}>
            By accessing or using the Services, you agree to be bound by these
            Terms. If you are using the Services on behalf of an organization,
            you are agreeing to these Terms for that organization and warrant
            that you have the authority to bind that organization to these
            Terms.
          </Text>
          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Acceptence of Terms</Text>
            <Text style={styles.mainText}>
              By accessing or using the Services, you agree to be bound by these
              Terms. If you are using the Services on behalf of an organization,
              you are agreeing to these Terms for that organization and warrant
              that you have the authority to bind that organization to these
              Terms.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Privacy</Text>
            <Text style={styles.mainText}>
              Your privacy is important to us. Our Privacy Policy outlines how
              we collect, use, and disclose information. By using the Services,
              you consent to the collection, use, and disclosure of your
              information as described in our Privacy Policy.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>User Conduct</Text>
            <Text style={styles.mainText}>
              You agree not to engage in any of the following prohibited
              activities:
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Violating any applicable laws or regulations.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Infringing the rights of others, including intellectual
              property rights.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Posting, transmitting, or otherwise making available
              any content that is harmful, threatening, unlawful, defamatory,
              infringing, abusive, inflammatory, harassing, vulgar, obscene,
              fraudulent, invasive of privacy, or otherwise objectionable.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Impersonating any person or entity, or falsely stating
              or otherwise misrepresenting yourself or your affiliation with any
              person or entity.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Interfering with or disrupting the Services or servers
              or networks connected to the Services.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Introducing viruses, worms, malware, or any other
              harmful code.
            </Text>
            <Text style={styles.mainText}>
              {"\u2022"} Collecting or storing personal data about other users.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Intellectual Property</Text>
            <Text style={styles.mainText}>
              The Services and their original content, features, and
              functionality are owned by QikGro and are protected by
              international copyright, trademark, patent, trade secret, and
              other intellectual property or proprietary rights laws.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Limitation of Liability</Text>
            <Text style={styles.mainText}>
              In no event shall QikGro, nor its directors, employees, partners,
              agents, suppliers, or affiliates, be liable for any indirect,
              incidental, special, consequential, or punitive damages, including
              without limitation, loss of profits, data, use, goodwill, or other
              intangible losses, resulting from (i) your access to or use of or
              inability to access or use the Services; (ii) any conduct or
              content of any third party on the Services; (iii) any content
              obtained from the Services; and (iv) unauthorized access, use, or
              alteration of your transmissions or content, whether based on
              warranty, contract, tort (including negligence), or any other
              legal theory, whether or not we have been informed of the
              possibility of such damage, and even if a remedy set forth herein
              is found to have failed of its essential purpose.
            </Text>
          </View>

          <View style={styles.leftBorderView}>
            <Text style={styles.headingText}>Governing Law</Text>
            <Text style={styles.mainText}>
              These Terms shall be governed and construed in accordance with the
              laws of QikGro, without regard to its conflict of law provisions.
            </Text>
          </View>

          <View style={[styles.leftBorderView, { marginBottom: 100 }]}>
            <Text style={styles.headingText}>Changes</Text>
            <Text style={styles.mainText}>
              We reserve the right, at our sole discretion, to modify or replace
              these Terms at any time. If a revision is material, we will try to
              provide at least 30 days' notice prior to any new terms taking
              effect. What constitutes a material change will be determined at
              our sole discretion.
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
    justifyContent: 'space-between'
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
    backgroundColor: '#4267B2',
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
  }
});

export default TermsOfService;

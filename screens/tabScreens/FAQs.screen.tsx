import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";

interface FAQ {
  questionText: string;
  answerText: string;
}

const FAQsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqData: FAQ[] = [
    {
      questionText:
        "Does Home Finder provide assistance in mortgage approvals?",
      answerText:
        "Home Finder, as a platform or service, typically focuses on helping individuals find homes or properties that match their criteria. While some real estate agencies or platforms might offer assistance with mortgage approvals indirectly by connecting users with mortgage lenders or providing resources on the mortgage approval process, the primary function of Home Finder is usually to facilitate property searches and listings. Direct assistance with mortgage approvals would typically be offered by financial institutions or mortgage brokers.",
    },
    {
      questionText:
        "What is the average price range of homes listed on Home Finder?",
      answerText:
        "The average price range of homes listed on Home Finder can vary greatly depending on the location, size, and amenities of the properties. It's best to use the search filters on the platform to narrow down your options based on your budget and preferences.",
    },
    {
      questionText: "Does Home Finder offer rental properties as well?",
      answerText:
        "Yes, Home Finder offers listings for both rental properties and homes for sale. You can use the search filters to specify whether you're interested in renting or buying, as well as other criteria such as location, price range, and property type.",
    },
    {
      questionText: "Can I save my favorite listings on Home Finder?",
      answerText:
        "Yes, Home Finder typically provides features that allow users to save their favorite listings for easy access later. You may need to create an account on the platform to use this feature and sync your saved listings across devices.",
    },
    {
      questionText: "Are there any fees for using Home Finder?",
      answerText:
        "Home Finder is often free for users to browse and search for properties. However, there may be fees associated with certain premium features or services, such as accessing detailed property reports or receiving personalized assistance from a real estate agent.",
    },
    {
      questionText:
        "Does Home Finder provide information about local schools and amenities?",
      answerText:
        "Yes, Home Finder may provide information about nearby schools, parks, shopping centers, and other amenities to help users make informed decisions about the neighborhoods they're interested in. This information is typically available alongside property listings.",
    },
    {
      questionText: "Can I contact sellers directly through Home Finder?",
      answerText:
        "Yes, Home Finder typically offers contact options for reaching out to sellers or their representatives directly through the platform. This may include phone numbers, email addresses, or messaging features, depending on the seller's preferences.",
    },
  ];

  const toggleAccordion = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  const isExpanded = (index: number) => {
    return expandedIndex === index;
  };

  const renderText = (answerText: string, index: number) => {
    if (!isExpanded(index)) {
      // Show only the first 18 words
      const words = answerText.split(" ").slice(0, 12).join(" ");
      return words + "...";
    } else {
      // Show the full text
      return answerText;
    }
  };

  const backBtnPressed = () => {
    navigation.goBack();
    setExpandedIndex(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4267B2" barStyle="light-content" />
      <TouchableOpacity
        style={{ position: "absolute", top: 30, left: 30 }}
        onPress={backBtnPressed}
      >
        <AntDesign name="arrowleft" size={26} color="#fff" />
      </TouchableOpacity>

      <View style={styles.header}>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginTop: 50,
          }}
        >
          <Image
            source={require("../../assets/faqImg.png")}
            style={{ width: 250, height: 250 }}
          />
          <Text
            style={{
              position: "absolute",
              bottom: -30,
              color: "#fff",
              fontSize: 22,
              fontWeight: "500",
            }}
          >
            How can we help you?
          </Text>
        </View>
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[
          styles.footer,
          {
            backgroundColor: "#fff",
          },
        ]}
      >
        <Text style={styles.mainHeading}>FAQs</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {faqData.map((faq, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => toggleAccordion(index)}
            >
              <View style={styles.faqBox}>
                <View style={styles.questionBox}>
                  <Text style={styles.questionText}>{faq.questionText}</Text>
                </View>
                <View style={styles.answerBox}>
                  <Text style={styles.answerText}>
                    {isExpanded(index)
                      ? faq.answerText
                      : renderText(faq.answerText, index)}
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.eyeCircle}
                  onPress={() => toggleAccordion(index)}
                >
                  <Entypo
                    name={isExpanded(index) ? "eye-with-line" : "eye"}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animatable.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4267B2",
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  footer: {
    flex: 3,
    // borderTopLeftRadius: 30,
    // borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  mainHeading: {
    color: "#4267B2",
    fontSize: 22,
    alignSelf: "center",
    marginBottom: 20,
  },
  faqBox: {
    backgroundColor: "#edeffb",
    borderRadius: 8,
    marginBottom: 40,
  },
  questionText: {
    color: "#4267B2",
  },
  questionBox: {
    padding: 20,
  },
  answerBox: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  answerText: {
    color: "#4A4A4A",
    lineHeight: 28,
  },
  eyeCircle: {
    backgroundColor: "#4267B2",
    borderRadius: 50,
    width: 45,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: -20,
    alignSelf: "center",
  },
});

export default FAQsScreen;

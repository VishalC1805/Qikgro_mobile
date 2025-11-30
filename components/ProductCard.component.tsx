import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import Colors from "../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Feather from "react-native-vector-icons/Feather";

interface ProductCardProps {
  image: string;
  productName: string;
  price: string;
  seeding: boolean;
  productLink: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  productName,
  price,
  seeding,
  productLink,
}) => {
  const handleProductLink = () => {
    const link = productLink;
    Linking.openURL(link);
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="center" />
      <View style={styles.details}>
        <Text style={styles.productName}>{productName}</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <FontAwesome
            name="rupee"
            color={Colors.ri_orange}
            size={12}
            style={{ marginRight: 5 }}
          />
          <Text style={styles.price}>{price}</Text>
        </View>
        <Text style={styles.seeding}>{seeding && "Free Product : Yes"}</Text>
      </View>
      {/* Icon in the top right corner */}
      <TouchableOpacity
        style={styles.linkIconContainer}
        onPress={handleProductLink}>
        <Feather name="external-link" color={Colors.primary} size={18} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
    marginTop: 10,
    position: "relative",
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 7,
  },
  details: {
    flex: 1,
    padding: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primary,
  },
  price: {
    fontSize: 14,
    color: "gray",
  },
  seeding: {
    fontSize: 12,
    color: "gray",
  },
  linkIconContainer: {
    position: "absolute",
    top: 5,
    right: 5,
  },
});

export default ProductCard;

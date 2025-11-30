import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Chip } from "react-native-paper";
import { Niche, Language } from "../constants/NicheLanguageData";

export interface Niche {
  id: number;
  niche_name: string;
}

export interface Language {
  id: number;
  language_name: string;
}

const ChipsComponent: React.FC<{
  data: (Niche | Language)[];
  onChipPress: (value: string) => void;
}> = ({ data, onChipPress }) => {
  const [selectedChipId, setSelectedChipId] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleChipPress = (itemId: number, value: string) => {
    setSelectedChipId(itemId === selectedChipId ? null : itemId);
    onChipPress(value);
  };

  return (
    <View style={styles.container}>
      {data.map((item) => (
        <Chip
          key={item.id}
          onPress={() =>
            handleChipPress(
              item.id,
              "language_name" in item
                ? (item as Language).language_name
                : (item as Niche).niche_name
            )
          }
          style={[
            styles.chipContainer,
            {
              width: "auto",
              backgroundColor: selectedChipId === item.id ? "#4267B2" : "#fff",
              borderColor: selectedChipId === item.id ? "#4267B2" : "#4267B2",
            },
          ]}>
          <Text
            style={[
              styles.chipText,
              { color: selectedChipId === item.id ? "white" : "#4267B2" },
            ]}>
            {"language_name" in item
              ? (item as Language).language_name
              : (item as Niche).niche_name}
          </Text>
        </Chip>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  chipContainer: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#4267B2",
    borderRadius: 20,
    marginBottom: 5,
    marginRight: 5,
  },
  chipText: {
    color: "#4267B2",
  },
});

export default ChipsComponent;

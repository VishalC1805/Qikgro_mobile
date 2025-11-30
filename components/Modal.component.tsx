import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import Colors from "../constants/Colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";

interface Niche {
  label: string;
  value: string;
}

interface NicheSelectionModalProps {
  visible: boolean;
  niches: Niche[];
  onClose: () => void;
  onNichePress: (niche: Niche) => void;
}

const NicheSelectionModal: React.FC<NicheSelectionModalProps> = ({
  visible,
  niches,
  onClose,
  onNichePress,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <FontAwesome name="times" color={Colors.text} size={20} />
            </TouchableOpacity>
            <FlatList
              data={niches}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => onNichePress(item)}>
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "#00000080",
  },
  modalContent: {
    backgroundColor: Colors.background,
    padding: 16,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    maxHeight: 450,
  },
  optionText: {
    fontSize: 18,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#d1cfcf",
  },
  closeButton: {
    paddingBottom: 8,
    alignItems: "flex-end",
  },
});

export default NicheSelectionModal;

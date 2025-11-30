import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import SearchBar from "react-native-dynamic-search-bar";
import Colors from "../constants/Colors";

const SearchBarComponent: React.FC = () => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}>
      <View>
        <SearchBar
          placeholder="Search here"
          onChangeText={(text) => setSearchValue(text)}
          style={{ backgroundColor: Colors.gray }}
        />
        <TouchableOpacity onPress={() => console.log(searchValue)}>
          <Text>Search</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
});

export default SearchBarComponent;

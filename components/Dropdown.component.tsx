import React, { useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface DropdownComponentProps {
  data: string;
  onDataChange: (selectedValue: string) => void;
}

const DropdownComponent: React.FC<DropdownComponentProps> = ({
  data,
  onDataChange,
}) => {
  const [isFocus, setIsFocus] = useState(false);

  const genderOptions = [
    {
      label: "Male",
      value: "Male",
      image: {
        uri: "https://www.vigcenter.com/public/all/images/default-image.jpg",
      },
    },
    {
      label: "Female",
      value: "Female",
      image: {
        uri: "https://www.vigcenter.com/public/all/images/default-image.jpg",
      },
    },
    {
      label: "Other",
      value: "Other",
      image: {
        uri: "https://www.vigcenter.com/public/all/images/default-image.jpg",
      },
    },
  ];

  return (
    <View style={styles.container}>
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: "gray" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={genderOptions}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? "Gender" : "..."}
        value={data}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item: any) => {
          onDataChange(item.value);
          setIsFocus(false);
        }}
      />
    </View>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 0,
    width: "100%",
  },
  dropdown: {
    height: 50,
    width: "100%",
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 14,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});

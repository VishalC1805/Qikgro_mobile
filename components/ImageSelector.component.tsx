import React, { useState } from "react";
import { TouchableOpacity, Image, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

interface ImagePickerExampleProps {
  onImagePick: (imageURI: string | null) => void;
}

const ImageSelector: React.FC<ImagePickerExampleProps> = ({ onImagePick }) => {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      onImagePick(result.assets[0].uri);
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={pickImage}>
        <View>
          {image ? (
            <Image
              source={{ uri: image }}
              style={{ width: 100, height: 100, borderRadius: 100 }}
            />
          ) : (
            <Image
              source={require("../assets/user-profile-icon.png")} // Replace with the path to your placeholder image
              style={{ width: 100, height: 100, borderRadius: 100 }}
            />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ImageSelector;

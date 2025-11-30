import React, { useState } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Text,
  Dimensions,
} from "react-native";
import Video from "react-native-video";
import { videoListInterface } from "../screens/tabScreens/Explores.screen";

interface VideoItemProps {
  videoDetails: videoListInterface;
}
const { width, height } = Dimensions.get("window");
const boxSize = Math.min(width, height);
const VideoItem: React.FC<VideoItemProps> = ({ videoDetails }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { videoUrl, thumbnailUrl } = videoDetails;
  return (
    <View style={styles.proTipsCardContainer}>
      <View style={styles.proTipsImagContainer}>
        <View style={styles.container}>
          {isPlaying ? (
            <Video
              source={{ uri: videoUrl }}
              style={styles.video}
              resizeMode="cover"
              onEnd={() => setIsPlaying(false)} // Reset after playing
              controls // Show playback controls
            />
          ) : (
            <TouchableOpacity onPress={() => setIsPlaying(true)}>
              <Image source={{ uri: thumbnailUrl }} style={styles.thumbnail} />
              <View style={styles.playButton}>
                <Text style={styles.playText}>▶</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 5,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 10,
    borderStyle: "solid",
    alignItems: "center",
  },
  thumbnail: {
    width: boxSize / 1.8,
    height: boxSize / 2.3,
    borderRadius: 10,
    resizeMode: "contain",
  },
  video: {
    position: "absolute",
    width: boxSize / 1.3,
    height: boxSize / 2.1,
    borderRadius: 10,
  },
  playButton: {
    position: "absolute",
    top: "35%",
    left: "33%",
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  playText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    marginTop: 1,
    fontSize: 16,
    fontWeight: "600",
  },
  proTipsCardContainer: {
    width: "26%",
  },
  proTipsImagContainer: {
    width: boxSize / 1.4,
    height: boxSize / 2.2,
    borderRadius: 1,
    marginBottom: 10,
  },
});

export default VideoItem;

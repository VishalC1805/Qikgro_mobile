import React from 'react';
import { Text, View, Dimensions, PixelRatio } from 'react-native';

interface ResponsiveTextProps {
  size?: number;
  children: React.ReactNode; 
}

const ResponsiveText: React.FC<ResponsiveTextProps & { style?: any }> = ({ size, children, style }) => {
    // Get the screen dimensions
  const screenWidth = Dimensions.get('window').width;

  // Calculate the ideal font size based on the screen width
  const fontSize = screenWidth / 20; // Adjust this ratio as needed

  // Adjust the font size based on device pixel density
  const adjustedFontSize = fontSize * PixelRatio.getFontScale();

  return (
    <View>
      <Text style={[style, { fontSize: size || adjustedFontSize }]}>
        {children}
      </Text>
    </View>
  );
};

export default ResponsiveText;

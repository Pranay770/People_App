import { Dimensions, PixelRatio } from "react-native";

// Get device screen size
const { width, height } = Dimensions.get("window");

// Base dimensions (design reference: iPhone 11 / 375x812)
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

/**
 * 📏 Scale based on width (horizontal scaling)
 */
export const scale = (size) => {
  return (width / guidelineBaseWidth) * size;
};

/**
 * 📏 Scale based on height (vertical scaling)
 */
export const verticalScale = (size) => {
  return (height / guidelineBaseHeight) * size;
};

/**
 * 📏 Moderate scale (best for font sizes)
 * prevents over-scaling on tablets
 */
export const moderateScale = (size, factor = 0.5) => {
  const scaledSize = scale(size);
  return size + (scaledSize - size) * factor;
};

/**
 * 📐 Normalize font size (pixel perfect text)
 */
export const normalize = (size) => {
  const newSize = scale(size);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};
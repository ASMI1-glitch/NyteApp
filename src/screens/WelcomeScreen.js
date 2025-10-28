// WelcomeScreen.js
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  View
} from "react-native";

const nyteLogo =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const fadeText = useRef(new Animated.Value(0)).current;
  const slideText = useRef(new Animated.Value(30)).current;

  const fadeLogo = useRef(new Animated.Value(0)).current;
  const slideLogo = useRef(new Animated.Value(-50)).current;
  const scaleLogo = useRef(new Animated.Value(0.4)).current;

  const moveUp = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Text fade in
      Animated.parallel([
        Animated.timing(fadeText, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideText, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(400),
      // Logo bounce in
      Animated.parallel([
        Animated.timing(fadeLogo, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.spring(slideLogo, {
          toValue: 8,
          speed: 1,
          bounciness: 18,
          useNativeDriver: true,
        }),
        Animated.spring(scaleLogo, {
          toValue: 1,
          speed: 1,
          bounciness: 18,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(1000),
      // Whole block moves slightly up but stays visible
      Animated.timing(moveUp, {
        toValue: -height * 0.15,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.row,
            {
              transform: [{ translateY: moveUp }],
            },
          ]}
        >
          <Animated.Text
            style={[
              styles.title,
              {
                opacity: fadeText,
                transform: [{ translateY: slideText }],
              },
            ]}
          >
            the epicurean
          </Animated.Text>

          <Animated.Image
            source={{ uri: nyteLogo }}
            style={[
              styles.logo,
              {
                opacity: fadeLogo,
                transform: [{ translateY: slideLogo }, { scale: scaleLogo }],
              },
            ]}
            resizeMode="contain"
          />
        </Animated.View>
      </View>

      {/* Down content that appears after animation */}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "transparent", // ✅ removed black background
  },
  container: {
    height: height,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: width >= 768 ? 40 : 34,
    fontWeight: "300",
    color: "#fff",
    letterSpacing: 2,
    marginRight: 14,
  },
  logo: {
    height: width >= 768 ? 82 : 72, // matches text size
    width: width >= 768 ? 82 : 72,
    marginBottom: 6,
  },
  nextSection: {
    height: height * 0.8,
    justifyContent: "center",
    alignItems: "center",
  },
  nextText: {
    fontSize: 20,
    color: "#aaa",
  },
});  
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  TouchableWithoutFeedback
} from "react-native";

const { width } = Dimensions.get("window");

const brandIntro = [
  "We believe the night is not just a time, but a canvas.",
  "A canvas for connection, for exhilaration, for liberation.",
];

const BrandIntro = () => {
  // Fade & translate for each line
  const fadeAnim = useRef(brandIntro.map(() => new Animated.Value(0))).current;
  const translateYAnim = useRef(brandIntro.map(() => new Animated.Value(50))).current;

  // Scale for each word (nested arrays)
  const scaleAnim = useRef(
    brandIntro.map((line) => line.split(" ").map(() => new Animated.Value(1)))
  ).current;

  // Animate lines on mount
  useEffect(() => {
    brandIntro.forEach((line, lineIndex) => {
      line.split(" ").forEach((_, wordIndex) => {
        Animated.parallel([
          Animated.timing(fadeAnim[lineIndex], {
            toValue: 1,
            duration: 800,
            delay: lineIndex * 300 + wordIndex * 100, // stagger per word
            useNativeDriver: true,
          }),
          Animated.timing(translateYAnim[lineIndex], {
            toValue: 0,
            duration: 800,
            delay: lineIndex * 300 + wordIndex * 100,
            useNativeDriver: true,
          }),
        ]).start();
      });
    });
  }, []);

  // Handle per-word touch animation
  const handlePressIn = (lineIndex, wordIndex) => {
    Animated.spring(scaleAnim[lineIndex][wordIndex], {
      toValue: 1.3,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (lineIndex, wordIndex) => {
    Animated.spring(scaleAnim[lineIndex][wordIndex], {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <ScrollView
      contentContainerStyle={{
        paddingTop: 60,
        paddingBottom: 60,
        alignItems: "center",
        justifyContent: "center",
      }}
      showsVerticalScrollIndicator={false}
    >
      {brandIntro.map((line, lineIndex) => (
        <Animated.View
          key={lineIndex}
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            opacity: fadeAnim[lineIndex],
            transform: [{ translateY: translateYAnim[lineIndex] }],
            marginBottom: 24,
          }}
        >
          {line.split(" ").map((word, wordIndex) => (
            <TouchableWithoutFeedback
              key={wordIndex}
              onPressIn={() => handlePressIn(lineIndex, wordIndex)}
              onPressOut={() => handlePressOut(lineIndex, wordIndex)}
            >
              <Animated.Text
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: width >= 768 ? 28 : 22,
                  fontWeight: "200",
                  marginHorizontal: 2,
                  transform: [{ scale: scaleAnim[lineIndex][wordIndex] }],
                }}
              >
                {word}
              </Animated.Text>
            </TouchableWithoutFeedback>
          ))}
        </Animated.View>
      ))}
    </ScrollView>
  );
};

export default BrandIntro;

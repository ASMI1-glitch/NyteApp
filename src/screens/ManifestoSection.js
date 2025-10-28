import { useEffect, useRef } from "react";
import { Animated, Dimensions, ScrollView, StyleSheet, Text } from "react-native";

const { width } = Dimensions.get("window");

const paragraphs = [
  [
    "At Nyte, we embrace the wisdom",
    "that true pleasure isn’t found in excess.",
    "But in the art of living fully,",
    "in moments that resonate deeply.",
  ],
  [
    "Just as ancients sought joy",
    "through curated experiences,",
    "We bring you nights that uplift,",
    "liberate, and enthrall.",
  ],
  [
    "We craft immersive moments",
    "infused with nocturnal bliss.",
    "We remove the stress, the planning,",
    "the uncertainty—so you don’t have to.",
  ],
  [
    "So you can immerse completely",
    "in the present moment.",
    "Whether it’s the joy of a hosted house party, or the rhythm of city’s best events.",
  ],
  [
    "Or a transcendent Nyte experience—",
    "We create the space for it.",
    "This isn’t about escape;",
    "it’s a return to what’s real.",
  ],
  [
    "Find your rhythm, your tribe,",
    "your boldest self under night’s shimmer.",
    "Experiences so seamless, they feel like destiny itself.",
  ],
  [
    "Join us. Let Nyte guide you",
    "to the deepest pleasures of life.",
    "Because night is not the end—it’s the beginning of what’s real.",
  ],
];

// Split paragraphs into 2-line blocks but keep as array of lines
const splitParagraphs = paragraphs.flatMap((para) => {
  const blocks = [];
  for (let i = 0; i < para.length; i += 2) {
    blocks.push(para.slice(i, i + 2));
  }
  return blocks;
});

const ManifestoSection = () => {
  const animValues = useRef(splitParagraphs.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    // Animate each block individually
    splitParagraphs.forEach((_, index) => {
      Animated.timing(animValues[index], {
        toValue: 1,
        duration: 700,
        delay: index * 300,
        useNativeDriver: true,
      }).start();
    });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {splitParagraphs.map((block, index) => (
        <Animated.View
          key={index}
          style={{
            opacity: animValues[index],
            transform: [
              {
                translateY: animValues[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
            marginBottom: 40,
            width: "100%",
            alignItems: "center", // ensures text is centered
          }}
        >
          {block.map((line, lineIndex) => (
            <Text
              key={lineIndex}
              style={[
                styles.lineText,
                {
                  textAlign: "center", // ensures wrap lines stay centered
                },
              ]}
            >
              {line}
            </Text>
          ))}
        </Animated.View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  lineText: {
    fontSize: width < 400 ? 18 : 20,
    fontWeight: "200",
    color: "#fff",
    lineHeight: 28,
    marginBottom: 6,
  },
});

export default ManifestoSection;

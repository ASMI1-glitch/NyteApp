// Hero.js
import { ActivityIndicator, Dimensions, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

const { width, height } = Dimensions.get("window");

export default function Hero() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: "https://www.nyte.life/manifesto" }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo={true}
        androidLayerType="hardware"   // 🔑 forces GPU acceleration
        setSupportMultipleWindows={false}
        cacheEnabled={true}
        overScrollMode="never"
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator
            style={{ flex: 1 }}
            size="large"
            color="#fff"
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // keeps background dark before load
  },
  webview: {
    flex: 1,
    width,
    height,
  },
});

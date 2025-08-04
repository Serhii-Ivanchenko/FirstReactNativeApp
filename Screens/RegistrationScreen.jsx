import { ImageBackground, StyleSheet, View } from "react-native";
import backgroundPhoto from "../assets/images/photo_bg.webp";

export default function RegistrationScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 0,
    },
    title: {
      marginTop: 16,
      paddingVertical: 8,
      borderWidth: 4,
      borderColor: "#20232a",
      borderRadius: 6,
      backgroundColor: "#61dafb",
      color: "#20232a",
      textAlign: "center",
      fontSize: 30,
      fontWeight: "bold",
    },
  });

    return <View style={styles.container}>
        <ImageBackground source={backgroundPhoto} style={{ flex: 1 }} resizeMode="cover">
        </ImageBackground>
  </View>;
}

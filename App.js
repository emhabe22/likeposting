import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function App() {
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    // Optimistic Update
    setLiked(!liked);
    setLoading(true);

    try {
      // Simulasi request ke server
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Data like berhasil disimpan ke server");
    } catch (error) {
      console.log(error);

      // rollback jika gagal
      setLiked(liked);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contoh Async - Like Posting</Text>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: liked ? "#ff4d6d" : "#4a90e2" },
        ]}
        onPress={handleLike}
      >
        <Text style={styles.buttonText}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </Text>
      </TouchableOpacity>

      {loading && (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" />
          <Text>Menyimpan ke server...</Text>
        </View>
      )}

      {!loading && (
        <Text style={{ marginTop: 20 }}>
          Status: {liked ? "Posting disukai" : "Belum disukai"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
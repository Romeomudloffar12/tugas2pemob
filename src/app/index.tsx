import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistem Jadwal Kuliah</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/mataKuliah")}
      >
        <Text style={styles.buttonText}>Ringkasan Mata Kuliah</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/pertemuan")}
      >
        <Text style={styles.buttonText}>Daftar Pertemuan</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/jadwal")}
      >
        <Text style={styles.buttonText}>Jadwal Per Hari</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    width: "100%",
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
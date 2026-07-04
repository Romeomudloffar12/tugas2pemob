import { View, Text, StyleSheet } from "react-native";
import { mataKuliah } from "../data/data";

export default function MataKuliah() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ringkasan Mata Kuliah</Text>

      {mataKuliah.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text>Nama : {item.nama}</Text>
          <Text>Kode : {item.kode}</Text>
          <Text>SKS : {item.sks}</Text>
          <Text>Dosen : {item.dosen}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ddd",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
});
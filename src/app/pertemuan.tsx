import { FlatList, Text, View, StyleSheet } from "react-native";
import { pertemuan } from "../data/data";

export default function Pertemuan() {
  return (
    <FlatList
      data={pertemuan}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={() => (
        <Text style={styles.title}>Daftar Pertemuan</Text>
      )}
      ItemSeparatorComponent={() => (
        <View style={{ height: 1, backgroundColor: "#ccc" }} />
      )}
      ListEmptyComponent={() => (
        <Text style={{ textAlign: "center" }}>Data Kosong</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>{item.matkul}</Text>
          <Text>Pertemuan {item.pertemuan}</Text>
          <Text>{item.topik}</Text>
          <Text>{item.tanggal}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    padding: 20,
  },
  card: {
    padding: 15,
  },
});
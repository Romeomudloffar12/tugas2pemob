import { SectionList, Text, View, StyleSheet } from "react-native";
import { jadwal } from "../data/data";

export default function Jadwal() {
  return (
    <SectionList
      sections={jadwal}
      keyExtractor={(item, index) => item.matkul + index}
      renderSectionHeader={({ section }) => (
        <Text style={styles.header}>{section.title}</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>{item.matkul}</Text>
          <Text>{item.ruang}</Text>
          <Text>{item.jam}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "navy",
    color: "white",
    padding: 10,
    fontWeight: "bold",
    fontSize: 20,
  },
  card: {
    padding: 15,
    borderBottomWidth: 1,
  },
});
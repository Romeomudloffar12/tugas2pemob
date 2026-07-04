import { SectionList, View, Text } from "react-native";
import { jadwal } from "../src/data/data";

export default function JadwalScreen() {
  return (
    <SectionList
      sections={jadwal}
      keyExtractor={(item, index) => item.matkul + index}
      renderSectionHeader={({ section }) => (
        <Text
          style={{
            backgroundColor: "navy",
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
            padding: 10,
          }}
        >
          {section.title}
        </Text>
      )}
      renderItem={({ item }) => (
        <View
          style={{
            padding: 15,
            borderBottomWidth: 1,
          }}
        >
          <Text>Mata Kuliah : {item.matkul}</Text>
          <Text>Ruangan : {item.ruang}</Text>
          <Text>Jam : {item.jam}</Text>
        </View>
      )}
    />
  );
}
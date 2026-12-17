import React from 'react';
import { View, Text, FlatList, SectionList, Pressable, TouchableOpacity, StyleSheet } from 'react-native';

const DATA = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' },
  { id: '3', title: 'Item 3' },
];

const SECTION_DATA = [
  {
    title: 'Món chính',
    data: ['Phở', 'Bún chả', 'Cơm tấm'],
  },
  {
    title: 'Món tráng miệng',
    data: ['Chè', 'Bánh flan', 'Kem'],
  },
];

const FlatListSectionList = () => {
  return (
    <View style={styles.container}>
      <Text>FlatList:</Text>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => alert(item.title)}>
            <Text style={styles.item}>{item.title}</Text>
          </Pressable>
        )}
      />

      <Text>SectionList:</Text>
      <SectionList
        sections={SECTION_DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => alert(item)}>
            <Text style={styles.item}>{item}</Text>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  header: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 10,
  },
});

export default FlatListSectionList;
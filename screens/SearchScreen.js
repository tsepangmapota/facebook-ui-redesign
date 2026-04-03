import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

const TRENDING = [
  { id: '1', title: 'Picnic vibes', posts: '18K posts' },
  { id: '2', title: 'Movie night', posts: '9.4K posts' },
  { id: '3', title: 'Weekend hangouts', posts: '5.2K posts' },
];

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.subtitle}>Explore fun plans, friends, and trending moments.</Text>

      <View style={styles.searchBox}>
        <MaterialCommunityIcons color="#98a2b3" name="magnify" size={20} />
        <TextInput
          editable={false}
          placeholder="Search fun activities"
          placeholderTextColor="#98a2b3"
          style={styles.input}
        />
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={TRENDING}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.trendCard}>
            <View style={styles.indexBubble}>
              <Text style={styles.indexText}>{index + 1}</Text>
            </View>
            <View>
              <Text style={styles.trendTitle}>{item.title}</Text>
              <Text style={styles.trendMeta}>{item.posts}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#101828',
  },
  subtitle: {
    marginTop: 6,
    color: '#667085',
    fontSize: 14,
    lineHeight: 21,
  },
  searchBox: {
    marginTop: 22,
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    color: '#101828',
    fontWeight: '600',
  },
  list: {
    paddingTop: 24,
    gap: 12,
  },
  trendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
  },
  indexBubble: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    color: '#1d4ed8',
    fontWeight: '800',
  },
  trendTitle: {
    color: '#101828',
    fontSize: 16,
    fontWeight: '800',
  },
  trendMeta: {
    marginTop: 4,
    color: '#667085',
    fontSize: 13,
    fontWeight: '600',
  },
});

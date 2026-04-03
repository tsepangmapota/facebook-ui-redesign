import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const NOTIFICATIONS = [
  { id: '1', text: 'Tlalane commented on your picnic photos.', time: '5m' },
  { id: '2', text: 'Mamosa shared your movie night post.', time: '1h' },
  { id: '3', text: 'Botle liked your latest story.', time: '3h' },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.subtitle}>See the latest updates from your friends and fun moments.</Text>

      <FlatList
        contentContainerStyle={styles.list}
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons color="#1877f2" name="bell-ring-outline" size={22} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.message}>{item.text}</Text>
              <Text style={styles.time}>{item.time}</Text>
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
  },
  list: {
    paddingTop: 24,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff8ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
  },
  message: {
    color: '#101828',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
  },
  time: {
    marginTop: 4,
    color: '#667085',
    fontSize: 12,
    fontWeight: '600',
  },
});

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.cover} />
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Tsepang Mapota</Text>
        <Text style={styles.bio}>Software Engineering student building modern mobile interfaces.</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>247</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Stories</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>52</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.9} style={styles.button}>
          <MaterialCommunityIcons color="#ffffff" name="account-edit-outline" size={20} />
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  cover: {
    height: 180,
    borderRadius: 30,
    backgroundColor: '#1877f2',
  },
  profileCard: {
    marginTop: -48,
    marginHorizontal: 10,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 22,
    alignItems: 'center',
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 4,
    borderColor: '#ffffff',
    marginTop: -74,
  },
  name: {
    marginTop: 14,
    color: '#101828',
    fontSize: 26,
    fontWeight: '900',
  },
  bio: {
    marginTop: 8,
    textAlign: 'center',
    color: '#667085',
    lineHeight: 21,
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 22,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  statNumber: {
    color: '#101828',
    fontSize: 20,
    fontWeight: '900',
  },
  statLabel: {
    marginTop: 4,
    color: '#667085',
    fontSize: 12,
    fontWeight: '700',
  },
  button: {
    marginTop: 22,
    width: '100%',
    height: 52,
    borderRadius: 18,
    backgroundColor: '#1877f2',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
  },
});

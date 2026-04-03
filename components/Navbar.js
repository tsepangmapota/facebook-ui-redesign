import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Navbar() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.brand}>facebook</Text>
        <Text style={styles.subtitle}>Redesigned social feed</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
          <MaterialCommunityIcons color="#101828" name="magnify" size={22} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
          <MaterialCommunityIcons color="#101828" name="facebook-messenger" size={22} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  brand: {
    color: '#1877f2',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: '#667085',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
});

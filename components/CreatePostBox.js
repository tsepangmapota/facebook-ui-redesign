import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Avatar from './Avatar';

const SHORTCUTS = [
  { label: 'Photo', icon: 'image-outline', color: '#12b76a' },
  { label: 'Live', icon: 'video-outline', color: '#f04438' },
  { label: 'Feeling', icon: 'emoticon-happy-outline', color: '#f79009' },
];

export default function CreatePostBox() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Avatar
          name="Tsepang Mapota"
          showBadge
          size={50}
          source="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
        />
        <TextInput
          editable={false}
          placeholder="What's on your mind?"
          placeholderTextColor="#98a2b3"
          style={styles.input}
        />
      </View>

      <View style={styles.shortcutRow}>
        {SHORTCUTS.map((shortcut) => (
          <TouchableOpacity activeOpacity={0.85} key={shortcut.label} style={styles.shortcutButton}>
            <MaterialCommunityIcons color={shortcut.color} name={shortcut.icon} size={20} />
            <Text style={styles.shortcutLabel}>{shortcut.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: '#f5f7fb',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#101828',
    fontWeight: '600',
  },
  shortcutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  shortcutButton: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    gap: 6,
  },
  shortcutLabel: {
    color: '#344054',
    fontSize: 12,
    fontWeight: '700',
  },
});

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const CONTENT_TYPES = [
  { label: 'Photo / Video', icon: 'image-multiple-outline' },
  { label: 'Check In', icon: 'map-marker-outline' },
  { label: 'Tag Friends', icon: 'account-multiple-plus-outline' },
];

export default function AddPostScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Post</Text>
      <Text style={styles.subtitle}>Draft your next update with a cleaner composer.</Text>

      <View style={styles.editorCard}>
        <Text style={styles.fieldLabel}>Post message</Text>
        <TextInput
          editable={false}
          multiline
          placeholder="What's on your mind?"
          placeholderTextColor="#98a2b3"
          style={styles.editor}
        />

        <Text style={styles.fieldLabel}>Add to your post</Text>
        <View style={styles.optionList}>
          {CONTENT_TYPES.map((item) => (
            <View key={item.label} style={styles.optionCard}>
              <MaterialCommunityIcons color="#1877f2" name={item.icon} size={22} />
              <Text style={styles.optionText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity activeOpacity={0.9} style={styles.publishButton}>
          <Text style={styles.publishText}>Share Now</Text>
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
  editorCard: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 20,
    gap: 14,
  },
  fieldLabel: {
    color: '#344054',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  editor: {
    minHeight: 140,
    borderRadius: 22,
    backgroundColor: '#f8fafc',
    textAlignVertical: 'top',
    padding: 18,
    color: '#101828',
  },
  optionList: {
    gap: 10,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  optionText: {
    color: '#101828',
    fontWeight: '700',
  },
  publishButton: {
    marginTop: 6,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#1877f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
});

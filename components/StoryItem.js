import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Avatar from './Avatar';

export default function StoryItem({ item }) {
  const isAddStory = item.type === 'add';

  if (isAddStory) {
    return (
      <TouchableOpacity activeOpacity={0.9} style={styles.card}>
        <View style={[styles.background, styles.addStoryBackground]}>
          <View style={styles.addStoryButton}>
            <MaterialCommunityIcons color="#ffffff" name="plus" size={22} />
          </View>
          <Text style={styles.addStoryText}>Create Story</Text>
          <Text style={styles.addStorySubtext}>Share a moment</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card}>
      <ImageBackground imageStyle={styles.image} source={{ uri: item.background }} style={styles.background}>
        <View style={styles.overlay} />
        <View style={styles.avatarContainer}>
          <Avatar name={item.name} size={42} source={item.avatar} />
        </View>
        <View style={styles.textWrap}>
          <Text numberOfLines={2} style={styles.storyName}>
            {item.name}
          </Text>
          <Text style={styles.storyMeta}>{item.time}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 118,
    height: 176,
    marginRight: 12,
    borderRadius: 24,
    overflow: 'hidden',
  },
  background: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 12,
  },
  image: {
    borderRadius: 24,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.18)',
  },
  avatarContainer: {
    zIndex: 1,
  },
  textWrap: {
    zIndex: 1,
  },
  storyName: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 14,
  },
  storyMeta: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    fontWeight: '600',
  },
  addStoryBackground: {
    backgroundColor: '#1877f2',
    justifyContent: 'flex-end',
  },
  addStoryButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.24)',
    marginBottom: 14,
  },
  addStoryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  addStorySubtext: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    marginTop: 6,
  },
});

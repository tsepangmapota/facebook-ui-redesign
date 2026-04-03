import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import CreatePostBox from '../components/CreatePostBox';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import StoryItem from '../components/StoryItem';

const STORIES = [
  { id: 'story-add', type: 'add' },
  {
    id: 'story-1',
    name: 'Neo Mokhachane',
    time: '15m ago',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    background:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'story-2',
    name: 'Tlalane Lepolesa',
    time: '30m ago',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    background:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'story-3',
    name: 'Senate Ntsoli',
    time: '1h ago',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    background:
      'https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=600&q=80',
  },
];

const POSTS = [
  {
    id: 'post-1',
    user: {
      name: 'Tsepang Mapota',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    },
    time: '2 hrs',
    caption:
      'Spent the afternoon at the park with friends, sharing snacks, music, and way too many laughs under the sun.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    likes: '1.4K',
    comments: 237,
    shares: 52,
  },
  {
    id: 'post-2',
    user: {
      name: 'Botle Masienyane',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    },
    time: '5 hrs',
    caption:
      'Saturday plans were perfect: bowling, milkshakes, and a playlist that kept everybody dancing between turns.',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
    likes: '980',
    comments: 141,
    shares: 18,
  },
  {
    id: 'post-3',
    user: {
      name: 'Mamosa Motsie',
      avatar:
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    },
    time: 'Yesterday',
    caption:
      'Nothing beats a chilled movie night with homemade popcorn, cozy blankets, and everyone arguing over the best comedy scenes.',
    image: null,
    likes: '643',
    comments: 88,
    shares: 11,
  },
];

function Header() {
  return (
    <View>
      <Navbar />
      <CreatePostBox />

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Stories</Text>
          <Text style={styles.sectionSubtext}>Catch up with your friends</Text>
        </View>
        <MaterialCommunityIcons color="#1877f2" name="arrow-right" size={22} />
      </View>

      <ScrollView
        contentContainerStyle={styles.storiesContainer}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {STORIES.map((story) => (
          <StoryItem item={story} key={story.id} />
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Latest Feed</Text>
          <Text style={styles.sectionSubtext}>Popular updates from your network</Text>
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <FlatList
      contentContainerStyle={styles.listContent}
      data={POSTS}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={Header}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
  },
  sectionSubtext: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '600',
    color: '#667085',
  },
  storiesContainer: {
    paddingBottom: 20,
  },
});

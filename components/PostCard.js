import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Avatar from './Avatar';

const ACTIONS = [
  { label: 'Like', icon: 'thumb-up-outline' },
  { label: 'Comment', icon: 'comment-outline' },
  { label: 'Share', icon: 'share-outline' },
];

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.userRow}>
          <Avatar name={post.user.name} showBadge size={52} source={post.user.avatar} />
          <View style={styles.userText}>
            <Text style={styles.userName}>{post.user.name}</Text>
            <Text style={styles.timestamp}>
              {post.time} · <MaterialCommunityIcons name="earth" size={12} /> Public
            </Text>
          </View>
        </View>
        <TouchableOpacity activeOpacity={0.85} style={styles.moreButton}>
          <MaterialCommunityIcons color="#667085" name="dots-horizontal" size={20} />
        </TouchableOpacity>
      </View>

      <Text style={styles.caption}>{post.caption}</Text>

      {post.image ? <Image source={{ uri: post.image }} style={styles.postImage} /> : null}

      <View style={styles.metricsRow}>
        <View style={styles.likesBubble}>
          <MaterialCommunityIcons color="#ffffff" name="thumb-up" size={12} />
        </View>
        <Text style={styles.metricsText}>{post.likes}</Text>
        <Text style={styles.metricsText}>{post.comments} comments</Text>
        <Text style={styles.metricsText}>{post.shares} shares</Text>
      </View>

      <View style={styles.actionsRow}>
        {ACTIONS.map((action) => (
          <TouchableOpacity activeOpacity={0.85} key={action.label} style={styles.actionButton}>
            <MaterialCommunityIcons color="#475467" name={action.icon} size={20} />
            <Text style={styles.actionText}>{action.label}</Text>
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
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userText: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#101828',
  },
  timestamp: {
    marginTop: 4,
    color: '#667085',
    fontSize: 12,
    fontWeight: '600',
  },
  moreButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f4f7',
  },
  caption: {
    marginTop: 14,
    color: '#344054',
    fontSize: 14,
    lineHeight: 22,
  },
  postImage: {
    width: '100%',
    height: 230,
    borderRadius: 20,
    marginTop: 14,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eaecf0',
    gap: 8,
    flexWrap: 'wrap',
  },
  likesBubble: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1877f2',
  },
  metricsText: {
    color: '#667085',
    fontSize: 12,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    height: 42,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionText: {
    color: '#475467',
    fontSize: 13,
    fontWeight: '700',
  },
});

import { Image, StyleSheet, Text, View } from 'react-native';

export default function Avatar({ size = 48, source, name, showBadge = false }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.wrapper, { width: size, height: size, borderRadius: size / 2 }]}>
      {source ? (
        <Image source={{ uri: source }} style={[styles.image, { borderRadius: size / 2 }]} />
      ) : (
        <View style={[styles.fallback, { borderRadius: size / 2 }]}>
          <Text style={[styles.initials, { fontSize: size * 0.32 }]}>{initials}</Text>
        </View>
      )}
      {showBadge ? <View style={styles.badge} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dbeafe',
  },
  initials: {
    color: '#1d4ed8',
    fontWeight: '800',
  },
  badge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#12b76a',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
});

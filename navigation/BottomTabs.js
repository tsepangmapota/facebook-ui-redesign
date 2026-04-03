import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const TAB_CONFIG = [
  { key: 'Home', label: 'Home', icon: 'home-variant' },
  { key: 'Search', label: 'Search', icon: 'magnify' },
  { key: 'Add', label: 'Add Post', icon: 'plus-box' },
  { key: 'Notifications', label: 'Alerts', icon: 'bell-outline' },
  { key: 'Profile', label: 'Profile', icon: 'account-circle-outline' },
];

export default function BottomTabs({ activeTab, onTabPress, tabs }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <TouchableOpacity
              activeOpacity={0.9}
              key={tab.key}
              onPress={() => onTabPress(tab.key)}
              style={styles.tabButton}
            >
              <View style={[styles.iconBadge, isActive && styles.iconBadgeActive]}>
                <MaterialCommunityIcons
                  color={isActive ? '#ffffff' : '#667085'}
                  name={tab.icon}
                  size={22}
                />
              </View>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 8,
    backgroundColor: '#f3f6fb',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 28,
    backgroundColor: '#ffffff',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f4f7',
  },
  iconBadgeActive: {
    backgroundColor: '#1877f2',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#667085',
  },
  tabLabelActive: {
    color: '#101828',
  },
});

import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import BottomTabs, { TAB_CONFIG } from './navigation/BottomTabs';
import AddPostScreen from './screens/AddPostScreen';
import HomeScreen from './screens/HomeScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SearchScreen from './screens/SearchScreen';

const SCREEN_COMPONENTS = {
  Home: HomeScreen,
  Search: SearchScreen,
  Add: AddPostScreen,
  Notifications: NotificationsScreen,
  Profile: ProfileScreen,
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const ActiveScreen = useMemo(() => SCREEN_COMPONENTS[activeTab], [activeTab]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appShell}>
        <View style={styles.screenContainer}>
          <ActiveScreen />
        </View>
        <BottomTabs activeTab={activeTab} onTabPress={setActiveTab} tabs={TAB_CONFIG} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f6fb',
  },
  appShell: {
    flex: 1,
    backgroundColor: '#f3f6fb',
  },
  screenContainer: {
    flex: 1,
  },
});

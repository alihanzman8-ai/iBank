import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Row {
  id: string;
  label: string;
  route?: string;
  value?: string;
}

const ROWS: Row[] = [
  { id: 'password', label: 'Password', route: '/change-password' },
  { id: 'touch', label: 'Touch ID' },
  { id: 'lang', label: 'Languages', route: '/language' },
  { id: 'info', label: 'App information', route: '/app-info' },
  { id: 'care', label: 'Customer care', value: '18009898' },
];

export default function SettingScreen() {
  const router = useRouter();

  const onPressRow = (row: Row) => {
    if (row.route) router.push(row.route as any);
    else if (row.id === 'care') Linking.openURL('tel:18009898');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#3629B7" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={26} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Setting</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLetter}>Н</Text>
        </View>
        <Text style={styles.name}>Нұркелді Өмірзақ</Text>

        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {ROWS.map((row) => (
            <TouchableOpacity
              key={row.id}
              style={styles.row}
              activeOpacity={0.7}
              onPress={() => onPressRow(row)}
            >
              <Text style={styles.rowLabel}>{row.label}</Text>
              {row.value ? (
                <Text style={styles.rowValue}>{row.value}</Text>
              ) : (
                <Ionicons name="chevron-forward" size={18} color="#B0B5C1" />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity onPress={() => router.push('/home' as any)} style={styles.tabIcon}>
          <Ionicons name="home-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/search' as any)} style={styles.tabIcon}>
          <Ionicons name="search-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/messages' as any)} style={styles.tabIcon}>
          <Ionicons name="mail-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
        <View style={styles.tabActive}>
          <Ionicons name="settings" size={18} color="#FFFFFF" />
          <Text style={styles.tabActiveText}>Setting</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#3629B7' },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  sheet: {
    flex: 1,
    marginTop: 44,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#4E98FF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginTop: -44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: { color: '#FFFFFF', fontSize: 34, fontWeight: '700' },
  name: { marginTop: 10, marginBottom: 12, fontSize: 15, fontWeight: '700', color: '#3629B7' },
  list: { alignSelf: 'stretch', paddingHorizontal: 20 },
  row: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F5',
  },
  rowLabel: { fontSize: 14, color: '#1C1C1E' },
  rowValue: { fontSize: 12, color: '#898989' },
  tabBar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F7',
    backgroundColor: '#FFFFFF',
  },
  tabIcon: { padding: 8 },
  tabActive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#3629B7',
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
  },
  tabActiveText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
});
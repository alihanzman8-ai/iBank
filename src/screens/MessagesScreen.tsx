import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { THREADS } from '../services/messagesData';

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={26} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Message</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {THREADS.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/message-chat' as any, params: { id: t.id } })}
          >
            <View style={[styles.iconBox, { backgroundColor: t.color }]}>
              <MaterialCommunityIcons name={t.icon as any} size={24} color="#FFFFFF" />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{t.title}</Text>
                <Text style={styles.cardDate}>{t.date}</Text>
              </View>
              <Text style={styles.cardPreview} numberOfLines={1}>
                {t.preview}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.tabBar}>
        <TouchableOpacity onPress={() => router.push('/home' as any)} style={styles.tabIcon}>
          <Ionicons name="home-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/search' as any)} style={styles.tabIcon}>
          <Ionicons name="search-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
        <View style={styles.tabActive}>
          <Ionicons name="mail" size={18} color="#FFFFFF" />
          <Text style={styles.tabActiveText}>Message</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/language' as any)} style={styles.tabIcon}>
          <Ionicons name="settings-outline" size={24} color="#7D848F" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F7',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1C1C1E' },
  list: { padding: 16, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEFF5',
    backgroundColor: '#F8F9FD',
  },
  iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  cardBody: { flex: 1 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
  cardDate: { fontSize: 11, color: '#898989' },
  cardPreview: { fontSize: 12, color: '#7D848F', marginTop: 3 },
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

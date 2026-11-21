import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChatMessage, getBankReply, INITIAL_MESSAGES, THREADS } from '../services/messagesData';

export default function MessageChatScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const threadId = id && INITIAL_MESSAGES[id] ? id : 'support';
  const thread = THREADS.find((t) => t.id === threadId)!;

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES[threadId]);
  const [text, setText] = useState('');
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const send = () => {
    const value = text.trim();
    if (!value) return;
    const stamp = Date.now();
    setMessages((m) => [...m, { id: `me-${stamp}`, from: 'me', text: value }]);
    setText('');
    const timer = setTimeout(() => {
      setMessages((m) => [...m, { id: `bank-${stamp}`, from: 'bank', text: getBankReply(value) }]);
    }, 700);
    timers.current.push(timer);
  };

  const renderItem = ({ item }: { item: ChatMessage }) => {
    const mine = item.from === 'me';
    return (
      <View>
        {item.date ? <Text style={styles.date}>{item.date}</Text> : null}
        <View style={[styles.bubble, mine ? styles.bubbleMe : styles.bubbleBank]}>
          <Text style={mine ? styles.textMe : styles.textBank}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={26} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{thread.title}</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Type something..."
            placeholderTextColor="#B0B5C1"
            returnKeyType="send"
            onSubmitEditing={send}
          />
          <TouchableOpacity
            style={[styles.sendButton, !text.trim() && styles.sendDisabled]}
            onPress={send}
            disabled={!text.trim()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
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
  date: {
    alignSelf: 'center',
    fontSize: 11,
    color: '#898989',
    marginBottom: 8,
    textDecorationLine: 'underline',
  },
  bubble: { maxWidth: '80%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14 },
  bubbleBank: { alignSelf: 'flex-start', backgroundColor: '#EEEDFF', borderTopLeftRadius: 4 },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: '#3629B7', borderBottomRightRadius: 4 },
  textBank: { fontSize: 13, color: '#1C1C1E', lineHeight: 19 },
  textMe: { fontSize: 13, color: '#FFFFFF', fontWeight: '600', lineHeight: 19 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F7',
  },
  input: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: '#ECEFF5',
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#1C1C1E',
    backgroundColor: '#F8F9FD',
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#3629B7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendDisabled: { opacity: 0.4 },
});

export interface MessageThread {
  id: string;
  title: string;
  date: string;
  preview: string;
  icon: string; // MaterialCommunityIcons name
  color: string;
}

export interface ChatMessage {
  id: string;
  from: 'bank' | 'me';
  text: string;
  date?: string;
}

export const THREADS: MessageThread[] = [
  { id: 'support', title: 'iBank Support', date: 'Today', preview: 'iBank : 256486 is the authorization code...', icon: 'bank', color: '#3629B7' },
  { id: 'accounts', title: 'Accounts', date: '12/10', preview: 'Your account is limited. Please follow...', icon: 'account', color: '#FF4267' },
  { id: 'security', title: 'Security Alert', date: '11/10', preview: 'New sign-in detected on your device...', icon: 'shield-alert', color: '#0890FE' },
  { id: 'transfers', title: 'Transfers', date: '10/11', preview: 'Your transfer has been processed...', icon: 'swap-horizontal', color: '#FFAC30' },
  { id: 'rates', title: 'Rates & Limits', date: '10/12', preview: 'Dear customer, daily limits were updated...', icon: 'percent', color: '#2CC8A8' },
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  support: [
    { id: 's1', from: 'bank', date: '8/10/2026', text: 'Did you attempt transaction on debit card ending in 0000 at Merchant in NJ for $1,200?\nReply YES or NO' },
    { id: 's2', from: 'me', text: 'Yes' },
    { id: 's3', from: 'bank', date: '8/10/2026', text: 'iBank : 256486 is your authorization code which expires in 10 minutes. If you didn\'t request the code.\nCall : 18009898 for assistance' },
    { id: 's4', from: 'me', text: 'Thanks!' },
  ],
  accounts: [
    { id: 'a1', from: 'bank', date: '12/10/2026', text: 'Your account is limited. Please follow the instructions in the app to verify your identity.' },
  ],
  security: [
    { id: 'c1', from: 'bank', date: '11/10/2026', text: 'New sign-in detected on your device. Was it you?\nReply YES or NO' },
  ],
  transfers: [
    { id: 't1', from: 'bank', date: '10/11/2026', text: 'Your transfer has been processed successfully.' },
  ],
  rates: [
    { id: 'r1', from: 'bank', date: '10/12/2026', text: 'Dear customer, daily transfer limits and deposit rates were updated. See Rates & Limits for details.' },
  ],
};

/** Local keyword-based reply logic (no external AI). */
export function getBankReply(input: string): string {
  const t = input.trim().toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has('yes', 'иә', 'иа', 'да')) {
    return 'Thank you for confirming. The transaction has been marked as authorized by you.';
  }
  if (t === 'no' || has('жоқ', 'нет', ' no ')) {
    return 'Understood. We have blocked your card and opened a dispute. Please call 18009898 for assistance.';
  }
  if (has('код', 'code', 'код')) {
    return 'Your new iBank authorization code is 482915. It expires in 10 minutes. Never share it with anyone.';
  }
  if (has('перевод', 'аудар', 'transfer')) {
    return 'You can make a transfer in the Transfers section. Daily limit: 2 000 000 ₸. Transfers between iBank accounts are free.';
  }
  if (has('limit', 'лимит', 'rate', 'курс', 'ставк')) {
    return 'Current limits and rates are in Rates & Limits. Need help choosing a deposit? Just ask.';
  }
  return 'Thank you for contacting iBank Support. Your request has been received and a specialist will reply shortly.';
}

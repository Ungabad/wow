export interface Content {
  id: string;
  title: string;
  type: 'workout' | 'devotional' | 'meditation' | 'reading';
  faithTradition: string[];
  duration: number;
  category: string;
  description: string;
  imageUrl: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

export const sampleContent: Content[] = [
  { id: '1', title: 'Morning Yoga Flow', type: 'workout', faithTradition: ['all'], duration: 20, category: 'Yoga', description: 'Gentle morning yoga to awaken your body', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458781676_01c911c3.webp', difficulty: 'beginner' },
  { id: '2', title: 'Christian Morning Prayer', type: 'devotional', faithTradition: ['christianity'], duration: 10, category: 'Prayer', description: 'Start your day with gratitude', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458786234_a2c94442.webp' },
  { id: '3', title: 'Mindful Breathing', type: 'meditation', faithTradition: ['buddhism', 'secular', 'multifaith'], duration: 15, category: 'Meditation', description: 'Find peace through breath', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458789040_20332e0c.webp' },
  { id: '4', title: 'Strength Training', type: 'workout', faithTradition: ['all'], duration: 30, category: 'Strength', description: 'Build physical resilience', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458792922_f3a18acd.webp', difficulty: 'intermediate' },
  { id: '5', title: 'Islamic Fajr Prayer', type: 'devotional', faithTradition: ['islam'], duration: 15, category: 'Prayer', description: 'Dawn prayer and reflection', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458789040_20332e0c.webp' },
  { id: '6', title: 'Jewish Shabbat Meditation', type: 'meditation', faithTradition: ['judaism'], duration: 12, category: 'Meditation', description: 'Peaceful Sabbath reflection', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458791184_e6f7239f.webp' },
  { id: '7', title: 'Hindu Yoga Practice', type: 'workout', faithTradition: ['hinduism'], duration: 45, category: 'Yoga', description: 'Traditional asana practice', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458785232_e4b25ece.webp', difficulty: 'intermediate' },
  { id: '8', title: 'Buddhist Loving-Kindness', type: 'meditation', faithTradition: ['buddhism'], duration: 20, category: 'Meditation', description: 'Metta meditation practice', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458786234_a2c94442.webp' },
  { id: '9', title: 'Cardio Dance', type: 'workout', faithTradition: ['all'], duration: 25, category: 'Cardio', description: 'Joyful movement celebration', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458794836_4d999523.webp', difficulty: 'beginner' },
  { id: '10', title: 'Universal Values Reading', type: 'reading', faithTradition: ['secular', 'multifaith'], duration: 8, category: 'Inspiration', description: 'Wisdom from many traditions', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458792055_ac3562f5.webp' },
  { id: '11', title: 'Sikh Morning Simran', type: 'devotional', faithTradition: ['sikhism'], duration: 18, category: 'Prayer', description: 'Meditative remembrance of God', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458791184_e6f7239f.webp' },
  { id: '12', title: 'Full Body HIIT', type: 'workout', faithTradition: ['all'], duration: 35, category: 'HIIT', description: 'High-intensity interval training', imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458792922_f3a18acd.webp', difficulty: 'advanced' },
];

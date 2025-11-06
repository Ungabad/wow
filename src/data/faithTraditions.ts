export interface FaithTradition {
  id: string;
  name: string;
  color: string;
  description: string;
}

export const faithTraditions: FaithTradition[] = [
  { id: 'christianity', name: 'Christianity', color: '#8B4513', description: 'Follow the teachings of Jesus Christ' },
  { id: 'islam', name: 'Islam', color: '#006400', description: 'Submit to the will of Allah' },
  { id: 'judaism', name: 'Judaism', color: '#0047AB', description: 'Ancient Abrahamic tradition' },
  { id: 'hinduism', name: 'Hinduism', color: '#FF6347', description: 'Dharmic spiritual path' },
  { id: 'buddhism', name: 'Buddhism', color: '#FFD700', description: 'Path to enlightenment' },
  { id: 'sikhism', name: 'Sikhism', color: '#FF8C00', description: 'Devotion to one God' },
  { id: 'bahai', name: 'Bahá\'í Faith', color: '#9370DB', description: 'Unity of all religions' },
  { id: 'multifaith', name: 'Multi-Faith', color: '#20B2AA', description: 'Draw from multiple traditions' },
  { id: 'spiritual', name: 'Spiritual (Non-Religious)', color: '#4682B4', description: 'Personal spiritual journey' },
  { id: 'secular', name: 'Secular/Inspirational', color: '#708090', description: 'Universal values & wisdom' },
];

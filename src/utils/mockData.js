// Mock data for testing and demo purposes

export const MOCK_STORIES = [
  {
    id: 'story_1',
    author: {
      id: 'user_demo_1',
      name: 'Maria Santos',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    },
    title: 'The Hidden Monastery of Bhutan',
    content: `Nestled high in the mountains of Bhutan lies a monastery that few tourists ever discover. Built over 300 years ago, it clings to a cliff face with breathtaking views of the valley below. The monks here maintain ancient traditions and welcome visitors with warm hospitality. I spent an entire afternoon listening to their chanting echoing through the stone corridors. The experience was transcendent.`,
    location: {
      lat: 27.5142,
      lng: 89.6431,
      address: 'Paro District, Bhutan',
      country: 'Bhutan',
    },
    images: [
      {
        id: 'img_1',
        url: 'https://images.unsplash.com/photo-1548013146-72e00b8eda6b?w=800',
        caption: 'Monastery perched on the cliff',
        order: 1,
      },
    ],
    metadata: {
      category: 'spiritual',
      tags: ['monastery', 'bhutan', 'buddhism', 'mountains'],
      language: 'en',
      readTime: '3 min',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    status: 'published',
    stats: {
      views: 42,
      likes: 12,
      shares: 3,
    },
  },
  {
    id: 'story_2',
    author: {
      id: 'user_demo_2',
      name: 'Ahmed Al-Rashid',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
    },
    title: 'Lost in the Souks of Marrakech',
    content: `The souks of Marrakech are a maze of narrow streets, vibrant colors, and intoxicating scents. Every corner reveals something new - spice merchants calling out prices, artisans crafting leather by hand, musicians playing traditional instruments. I got completely lost but discovered the most authentic local restaurant tucked away in an alley. No tourists, just locals enjoying their dinner. The tagine was unforgettable.`,
    location: {
      lat: 31.6295,
      lng: -7.9811,
      address: 'Medina, Marrakech, Morocco',
      country: 'Morocco',
    },
    images: [
      {
        id: 'img_2',
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
        caption: 'Souk street with colorful textiles',
        order: 1,
      },
    ],
    metadata: {
      category: 'cultural',
      tags: ['marrakech', 'souks', 'morocco', 'local-food'],
      language: 'en',
      readTime: '4 min',
      createdAt: '2024-01-20T14:30:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
    },
    status: 'published',
    stats: {
      views: 58,
      likes: 19,
      shares: 7,
    },
  },
  {
    id: 'story_3',
    author: {
      id: 'user_demo_3',
      name: 'Anna Kowalski',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna',
    },
    title: 'Communing with Nature in New Zealand',
    content: `Milford Sound in New Zealand is one of the most spectacular natural wonders I've ever witnessed. Massive waterfalls cascade down sheer cliffs, and the sound of nature is almost deafening. But what struck me most was meeting a local Maori guide who shared the spiritual significance of the landscape to his people. The mountains, the water, the very air seemed alive with stories passed down through generations.`,
    location: {
      lat: -44.6720,
      lng: 168.0753,
      address: 'Milford Sound, Fiordland, New Zealand',
      country: 'New Zealand',
    },
    images: [
      {
        id: 'img_3',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        caption: 'Milford Sound waterfall',
        order: 1,
      },
    ],
    metadata: {
      category: 'natural',
      tags: ['new-zealand', 'nature', 'maori-culture', 'adventure'],
      language: 'en',
      readTime: '3 min',
      createdAt: '2024-02-01T09:15:00Z',
      updatedAt: '2024-02-01T09:15:00Z',
    },
    status: 'published',
    stats: {
      views: 73,
      likes: 28,
      shares: 11,
    },
  },
  {
    id: 'story_4',
    author: {
      id: 'user_demo_4',
      name: 'Carlos Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    },
    title: 'The Forgotten Streets of Old Havana',
    content: `Time seems to have stopped in the colonial streets of Old Havana. Colorful buildings from the 1950s stand frozen in time, their paint peeling but still vibrant. The locals are the true treasure though - passionate about their history, their music, their way of life. I spent hours on street corners listening to stories, sipping mojitos, and feeling the pulse of a island nation navigating its unique path.`,
    location: {
      lat: 23.1383,
      lng: -82.3633,
      address: 'Old Havana, Havana, Cuba',
      country: 'Cuba',
    },
    images: [
      {
        id: 'img_4',
        url: 'https://images.unsplash.com/photo-1596981784445-4cd6f404dd71?w=800',
        caption: 'Colorful colonial buildings',
        order: 1,
      },
    ],
    metadata: {
      category: 'historical',
      tags: ['cuba', 'havana', 'colonial', 'architecture'],
      language: 'en',
      readTime: '4 min',
      createdAt: '2024-02-10T16:45:00Z',
      updatedAt: '2024-02-10T16:45:00Z',
    },
    status: 'published',
    stats: {
      views: 91,
      likes: 35,
      shares: 14,
    },
  },
]

export const STORY_CATEGORIES = [
  { id: 'historical', name: 'Historical Sites' },
  { id: 'cultural', name: 'Cultural Experience' },
  { id: 'natural', name: 'Natural Wonder' },
  { id: 'spiritual', name: 'Spiritual Place' },
  { id: 'adventure', name: 'Adventure' },
  { id: 'foodie', name: 'Food & Cuisine' },
  { id: 'art', name: 'Art & Architecture' },
  { id: 'general', name: 'General Interest' },
]

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
]

// Initialize mock data in localStorage if not already there
export function initializeMockData() {
  const existing = localStorage.getItem('travel_stories')
  if (!existing) {
    localStorage.setItem('travel_stories', JSON.stringify(MOCK_STORIES))
  }
}

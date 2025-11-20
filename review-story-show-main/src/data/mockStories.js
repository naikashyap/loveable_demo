// src/data/mockStories.js

export const mockStories = [
  {
    id: 's1',
    mediaUrl:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop',
    mediaType: 'image',
    customerName: 'Aditya R.',
    customerAvatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
    caption:
      'The packaging is incredible! A 5-star experience from unboxing to first spray.',
    rating: 5,
    timestamp: '2h ago',
    products: [{ id: 'p1', name: 'Premium Luxury Perfume', productUrl: '/product' }],
    isViewed: false,
  },
  {
    id: 's2',
    mediaUrl:
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=800&fit=crop',
    mediaType: 'image',
    customerName: 'Maya S.',
    customerAvatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
    caption: 'A truly long-lasting scent. Worth every rupee!',
    rating: 4.5,
    timestamp: '1d ago',
    products: [],
    isViewed: false,
  },
  {
    id: 's3',
    mediaUrl:
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&h=800&fit=crop',
    mediaType: 'image',
    customerName: 'Rohit P.',
    customerAvatar:
      'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohit',
    caption: 'Strong and subtle, perfect balance.',
    rating: 4.0,
    timestamp: '3d ago',
    products: [],
    isViewed: false,
  },
];

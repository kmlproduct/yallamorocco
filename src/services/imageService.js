// Image service for fetching background images
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || import.meta.env.REACT_APP_UNSPLASH_ACCESS_KEY || 'YOUR_UNSPLASH_ACCESS_KEY';

// Fallback images in case API fails - using specific Morocco themes with optimized sizes
export const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80', // Luxury hotel/riad interior
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=800&fit=crop&q=80', // Football stadium
  'https://images.unsplash.com/photo-1544124499-58912cbddaad?w=1200&h=800&fit=crop&q=80', // Moroccan food/tagine
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop&q=80', // Market/bazaar street
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&q=80'  // Mountain landscape
];

// Direct image URLs as additional fallback - guaranteed to work
const DIRECT_IMAGE_URLS = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80', // Luxury hotel
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=800&fit=crop&q=80', // Stadium
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=800&fit=crop&q=80', // Food
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop&q=80', // Market
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&q=80'  // Mountains
];

// Fetch single image with timeout and error handling
const fetchImageWithTimeout = async (query, index) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000); // 4 second timeout

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
      {
        headers: {
          'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
        signal: controller.signal
      }
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (data.results && data.results.length > 0) {
      console.log(`✓ Image ${index + 1} loaded from API: ${query}`);
      return data.results[0].urls.regular;
    } else {
      throw new Error('No images found');
    }
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`✗ API failed for "${query}", using direct URL`);
    // Use direct fallback URL instead
    return DIRECT_IMAGE_URLS[index % DIRECT_IMAGE_URLS.length];
  }
};

// Optimized image fetching with Promise.allSettled for partial failure recovery
export const fetchMoroccoImages = async () => {
  console.log('🌄 Fetching Morocco-themed images with optimized performance...');

  // Search queries for more reliable results
  const MOROCCO_THEMES = [
    'luxury hotel marrakech',
    'football stadium',
    'moroccan food tagine',
    'market souk',
    'mountain landscape'
  ];

  // If no API key, return direct fallback images immediately
  if (UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
    console.warn('⚠️ Using direct fallback images. Set VITE_UNSPLASH_ACCESS_KEY in .env to use Unsplash API');
    return DIRECT_IMAGE_URLS;
  }

  const imagePromises = MOROCCO_THEMES.map((theme, index) =>
    fetchImageWithTimeout(theme, index)
  );

  const results = await Promise.allSettled(imagePromises);

  const images = results.map((result, index) => {
    if (result.status === 'fulfilled') {
      return result.value;
    } else {
      console.warn(`✗ Image ${index + 1} failed, using direct URL`);
      return DIRECT_IMAGE_URLS[index % DIRECT_IMAGE_URLS.length];
    }
  });

  console.log(`✅ Image fetching complete: ${images.length} images ready`);
  return images;
};

// Get image labels for display
export const getImageLabels = () => [
  'Luxury Riads',
  'World Cup Stadiums',
  'Moroccan Cuisine',
  'Medina Markets',
  'Atlas Mountains'
];
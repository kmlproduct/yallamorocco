import { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import styles from './Restaurants.module.css';

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [priceLevel, setPriceLevel] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const restaurantDatabase = [
    {
      id: 1,
      name: 'Nomad',
      city: 'Marrakech',
      cuisine: 'Moroccan Fusion',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      priceLevel: 4,
      avgPrice: 85,
      rating: 4.8,
      reviews: 1247,
      description: 'Award-winning restaurant blending traditional Moroccan flavors with modern techniques.',
      specialty: 'Tagine & Couscous',
      features: ['Fine Dining', 'Wine List', 'Outdoor Seating', 'Live Music'],
      featured: true
    },
    {
      id: 2,
      name: 'Café Clock',
      city: 'Marrakech',
      cuisine: 'Moroccan',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 45,
      rating: 4.6,
      reviews: 892,
      description: 'Authentic Moroccan cuisine in a stunning riad setting with traditional decor.',
      specialty: 'Pastilla & Harira',
      features: ['Traditional', 'Rooftop Terrace', 'Cultural Shows', 'Vegetarian Options'],
      featured: true
    },
    {
      id: 3,
      name: 'Le Jardin',
      city: 'Marrakech',
      cuisine: 'French-Moroccan',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
      priceLevel: 4,
      avgPrice: 75,
      rating: 4.7,
      reviews: 634,
      description: 'Elegant garden restaurant serving French-inspired Moroccan cuisine.',
      specialty: 'Seafood Tagine',
      features: ['Garden Dining', 'Cocktail Bar', 'Private Events', 'Valet Parking'],
      featured: false
    },
    {
      id: 4,
      name: 'Dar Moha',
      city: 'Marrakech',
      cuisine: 'Moroccan',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop',
      priceLevel: 5,
      avgPrice: 150,
      rating: 4.9,
      reviews: 756,
      description: 'Michelin-starred restaurant offering exceptional Moroccan gastronomy.',
      specialty: 'Modern Moroccan',
      features: ['Michelin Star', 'Chef\'s Table', 'Wine Cellar', 'Personalized Service'],
      featured: true
    },
    {
      id: 5,
      name: 'Souk Cuisine',
      city: 'Marrakech',
      cuisine: 'Street Food',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
      priceLevel: 2,
      avgPrice: 25,
      rating: 4.4,
      reviews: 423,
      description: 'Authentic street food experience in the heart of the souk.',
      specialty: 'Grilled Meats',
      features: ['Street Food', 'Quick Service', 'Local Flavors', 'Budget Friendly'],
      featured: false
    },
    {
      id: 6,
      name: 'Villa Terrace',
      city: 'Essaouira',
      cuisine: 'Seafood',
      image: 'https://images.unsplash.com/photo-1551218377-a0a8b6e1c2b8?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 55,
      rating: 4.5,
      reviews: 567,
      description: 'Fresh seafood restaurant overlooking the Atlantic Ocean.',
      specialty: 'Fresh Fish',
      features: ['Ocean View', 'Fresh Seafood', 'Sunset Dining', 'Beach Access'],
      featured: true
    },
    {
      id: 7,
      name: 'Taros Café',
      city: 'Essaouira',
      cuisine: 'International',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 40,
      rating: 4.3,
      reviews: 345,
      description: 'Relaxed beach café serving international cuisine with Moroccan influences.',
      specialty: 'Pasta & Pizza',
      features: ['Beachfront', 'Casual Dining', 'WiFi', 'Pet Friendly'],
      featured: false
    },
    {
      id: 8,
      name: 'Riad Kniza',
      city: 'Fes',
      cuisine: 'Moroccan Traditional',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 50,
      rating: 4.6,
      reviews: 678,
      description: 'Traditional Moroccan dining in a beautifully restored riad.',
      specialty: 'Fassi Cuisine',
      features: ['Traditional Decor', 'Family Style', 'Cultural Experience', 'Guided Tours'],
      featured: false
    },
    {
      id: 9,
      name: 'Café Clock Fes',
      city: 'Fes',
      cuisine: 'Moroccan',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 42,
      rating: 4.5,
      reviews: 456,
      description: 'Sister restaurant of the famous Marrakech location, serving authentic Moroccan fare.',
      specialty: 'Medina Specialties',
      features: ['Historic Setting', 'Traditional Music', 'Photo Gallery', 'Souvenir Shop'],
      featured: false
    },
    {
      id: 10,
      name: 'Palmeraie Golf Palace',
      city: 'Marrakech',
      cuisine: 'International',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
      priceLevel: 4,
      avgPrice: 90,
      rating: 4.7,
      reviews: 789,
      description: 'Upscale restaurant at a luxury golf resort with panoramic views.',
      specialty: 'Grilled Specialties',
      features: ['Golf Course View', 'Fine Dining', 'Cocktail Lounge', 'Valet Service'],
      featured: true
    },
    {
      id: 11,
      name: 'Nomad Rabat',
      city: 'Rabat',
      cuisine: 'Modern Moroccan',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      priceLevel: 4,
      avgPrice: 70,
      rating: 4.6,
      reviews: 534,
      description: 'Contemporary take on Moroccan cuisine in the capital city.',
      specialty: 'Fusion Dishes',
      features: ['Modern Design', 'Craft Cocktails', 'Live Entertainment', 'Business Lunch'],
      featured: false
    },
    {
      id: 12,
      name: 'Atlas Mountain Lodge',
      city: 'Ourika Valley',
      cuisine: 'Mountain Cuisine',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      priceLevel: 3,
      avgPrice: 35,
      rating: 4.4,
      reviews: 298,
      description: 'Rustic mountain restaurant serving local Berber specialties.',
      specialty: 'Berber Tagine',
      features: ['Mountain Views', 'Local Ingredients', 'Traditional Cooking', 'Hiking Tours'],
      featured: false
    }
  ];

  useEffect(() => {
    setRestaurants(restaurantDatabase);
  }, []);

  useEffect(() => {
    let filtered = restaurants.filter(restaurant => {
      const cityMatch = selectedCity === 'All' || restaurant.city === selectedCity;
      const cuisineMatch = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;
      const priceMatch = priceLevel === 'All' || restaurant.priceLevel <= parseInt(priceLevel);
      const ratingMatch = restaurant.rating >= minRating;
      const searchMatch =
        searchQuery === '' ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());

      return cityMatch && cuisineMatch && priceMatch && ratingMatch && searchMatch;
    });

    setFilteredRestaurants(filtered);
  }, [restaurants, selectedCity, selectedCuisine, priceLevel, minRating, searchQuery]);

  const cities = ['All', 'Marrakech', 'Essaouira', 'Fes', 'Rabat', 'Ourika Valley'];
  const cuisines = ['All', 'Moroccan', 'Moroccan Fusion', 'French-Moroccan', 'Seafood', 'International', 'Street Food', 'Modern Moroccan', 'Mountain Cuisine', 'Traditional'];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Fine Dining in Morocco</h1>
        <p>Discover exceptional restaurants and culinary experiences across Morocco</p>
      </div>

      <div className={styles.contentWrapper}>
        <aside className={styles.sidebar}>
          <div className={styles.filterSection}>
            <h3>Search Restaurants</h3>
            <input
              type="text"
              placeholder="Search by name, city, or cuisine..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterSection}>
            <h3>Cities</h3>
            <div className={styles.cityButtons}>
              {cities.map(city => (
                <button
                  key={city}
                  className={`${styles.cityBtn} ${selectedCity === city ? styles.active : ''}`}
                  onClick={() => setSelectedCity(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <h3>Cuisine Type</h3>
            <div className={styles.cuisineButtons}>
              {cuisines.map(cuisine => (
                <button
                  key={cuisine}
                  className={`${styles.cuisineBtn} ${selectedCuisine === cuisine ? styles.active : ''}`}
                  onClick={() => setSelectedCuisine(cuisine)}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <h3>Price Level</h3>
            <div className={styles.priceButtons}>
              <button
                className={`${styles.priceBtn} ${priceLevel === 'All' ? styles.active : ''}`}
                onClick={() => setPriceLevel('All')}
              >
                All Prices
              </button>
              <button
                className={`${styles.priceBtn} ${priceLevel === '2' ? styles.active : ''}`}
                onClick={() => setPriceLevel('2')}
              >
                $ - Budget
              </button>
              <button
                className={`${styles.priceBtn} ${priceLevel === '3' ? styles.active : ''}`}
                onClick={() => setPriceLevel('3')}
              >
                $$ - Moderate
              </button>
              <button
                className={`${styles.priceBtn} ${priceLevel === '4' ? styles.active : ''}`}
                onClick={() => setPriceLevel('4')}
              >
                $$$ - Expensive
              </button>
              <button
                className={`${styles.priceBtn} ${priceLevel === '5' ? styles.active : ''}`}
                onClick={() => setPriceLevel('5')}
              >
                $$$$ - Very Expensive
              </button>
            </div>
          </div>

          <div className={styles.filterSection}>
            <h3>Minimum Rating</h3>
            <div className={styles.ratingFilter}>
              {[0, 3, 3.5, 4, 4.5].map(rating => (
                <button
                  key={rating}
                  className={`${styles.ratingBtn} ${minRating === rating ? styles.active : ''}`}
                  onClick={() => setMinRating(rating)}
                >
                  {rating === 0 ? 'All' : `${rating}+ ★`}
                </button>
              ))}
            </div>
          </div>

          <button
            className={styles.resetBtn}
            onClick={() => {
              setSelectedCity('All');
              setSelectedCuisine('All');
              setPriceLevel('All');
              setMinRating(0);
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </aside>

        <main className={styles.restaurantGrid}>
          {filteredRestaurants.length > 0 ? (
            <>
              <div className={styles.resultCount}>
                Found {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
              </div>
              <div className={styles.grid}>
                {filteredRestaurants.map(restaurant => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </>
          ) : (
            <div className={styles.noResults}>
              <p>No restaurants found matching your criteria.</p>
              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSelectedCity('All');
                  setSelectedCuisine('All');
                  setPriceLevel('All');
                  setMinRating(0);
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Restaurants;
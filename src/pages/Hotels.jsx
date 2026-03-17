import { useState, useEffect } from 'react';
import HotelCard from '../components/HotelCard';
import styles from './Hotels.module.css';

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [selectedCity, setSelectedCity] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const hotelDatabase = [
    {
      id: 1,
      name: 'Royal Mansour Marrakech',
      city: 'Marrakech',
      type: '5-Star Luxury',
      image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop',
      price: 450,
      rating: 4.9,
      reviews: 1284,
      description: 'A stunning luxury riad in the medina with traditional architecture and modern amenities.',
      amenities: ['Spa', 'Pool', 'Restaurant', 'WiFi', 'AC', 'Concierge'],
      featured: true
    },
    {
      id: 2,
      name: 'La Mamounia Marrakech',
      city: 'Marrakech',
      type: '5-Star Hotel',
      image: 'https://images.unsplash.com/photo-1564078369132-521d35973c1f?w=400&h=300&fit=crop',
      price: 380,
      rating: 4.8,
      reviews: 952,
      description: 'Iconic palace hotel with lush gardens and championship golf course.',
      amenities: ['Golf', 'Spa', 'Pool', 'Restaurant', 'Bar', 'WiFi'],
      featured: true
    },
    {
      id: 3,
      name: 'Riad Dar Anika',
      city: 'Marrakech',
      type: '4-Star Riad',
      image: 'https://images.unsplash.com/photo-1566195992212-5f87365ee67d?w=400&h=300&fit=crop',
      price: 150,
      rating: 4.7,
      reviews: 456,
      description: 'Boutique riad with rooftop terrace overlooking the medina.',
      amenities: ['Rooftop', 'Restaurant', 'Room Service', 'WiFi', 'Hammam'],
      featured: false
    },
    {
      id: 4,
      name: 'The Oberoi Marrakech',
      city: 'Marrakech',
      type: '5-Star Hotel',
      image: 'https://images.unsplash.com/photo-1571896349842-b08d4ca1205b?w=400&h=300&fit=crop',
      price: 420,
      rating: 4.9,
      reviews: 678,
      description: 'Contemporary luxury resort with world-class service.',
      amenities: ['Pool', 'Spa', 'Restaurant', 'WiFi', 'Concierge', 'Fitness'],
      featured: true
    },
    {
      id: 5,
      name: 'Riad Blanc Marrakech',
      city: 'Marrakech',
      type: '3-Star Riad',
      image: 'https://images.unsplash.com/photo-1618278865808-c5e4c13c63a9?w=400&h=300&fit=crop',
      price: 95,
      rating: 4.5,
      reviews: 324,
      description: 'Charming traditional riad with modern comforts.',
      amenities: ['WiFi', 'Room Service', 'Restaurant', 'Parking'],
      featured: false
    },
    {
      id: 6,
      name: 'Sofitel Essaouira Mogador Golf & Spa',
      city: 'Essaouira',
      type: '5-Star Hotel',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      price: 320,
      rating: 4.7,
      reviews: 567,
      description: 'Beachfront luxury hotel with championship golf course.',
      amenities: ['Beach', 'Pool', 'Golf', 'Spa', 'Restaurant', 'WiFi'],
      featured: true
    },
    {
      id: 7,
      name: 'Riad Dar Zannia',
      city: 'Essaouira',
      type: '4-Star Riad',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop',
      price: 180,
      rating: 4.6,
      reviews: 289,
      description: 'Waterfront riad with stunning sea views and local cuisine.',
      amenities: ['Sea View', 'Restaurant', 'Terrace', 'WiFi', 'Hammam'],
      featured: false
    },
    {
      id: 8,
      name: 'Dar Al-Baraka Essaouira',
      city: 'Essaouira',
      type: '3-Star Guesthouse',
      image: 'https://images.unsplash.com/photo-1470854885457-bfcf7f58cc5f?w=400&h=300&fit=crop',
      price: 85,
      rating: 4.4,
      reviews: 198,
      description: 'Cozy guesthouse near the harbor and beach.',
      amenities: ['Room Service', 'WiFi', 'Terrace', 'Parking'],
      featured: false
    },
    {
      id: 9,
      name: 'Four Seasons Fes',
      city: 'Fes',
      type: '5-Star Palace Hotel',
      image: 'https://images.unsplash.com/photo-1566195999712-f6aa41acd94c?w=400&h=300&fit=crop',
      price: 500,
      rating: 4.9,
      reviews: 834,
      description: 'Ultra-luxury palace in the heart of ancient Fes with traditional design.',
      amenities: ['Spa', 'Pool', 'Restaurant', 'Gardens', 'Concierge', 'WiFi'],
      featured: true
    },
    {
      id: 10,
      name: 'Riad Lorsque',
      city: 'Fes',
      type: '4-Star Riad',
      image: 'https://images.unsplash.com/photo-1570129477492-45324003d19f?w=400&h=300&fit=crop',
      price: 200,
      rating: 4.7,
      reviews: 412,
      description: 'Elegant riad with courtyard fountain and traditional hammam.',
      amenities: ['Hammam', 'Restaurant', 'WiFi', 'Room Service', 'Library'],
      featured: false
    },
    {
      id: 11,
      name: 'Mandarin Oriental Marrakech',
      city: 'Marrakech',
      type: '5-Star Resort',
      image: 'https://images.unsplash.com/photo-1529290130-2a7ed7ce338e?w=400&h=300&fit=crop',
      price: 480,
      rating: 4.9,
      reviews: 723,
      description: 'Ultimate luxury resort with extensive spa and wellness facilities.',
      amenities: ['Spa', 'Pool', 'Restaurant', 'Bar', 'WiFi', 'Concierge'],
      featured: true
    },
    {
      id: 12,
      name: 'Hotel Kasbah Ait Benhaddou',
      city: 'Ait Benhaddou',
      type: '4-Star Hotel',
      image: 'https://images.unsplash.com/photo-1542601906960-ba2006ce398f?w=400&h=300&fit=crop',
      price: 130,
      rating: 4.6,
      reviews: 267,
      description: 'Historic kasbah converted into boutique hotel with UNESCO site views.',
      amenities: ['Restaurant', 'Terrace', 'WiFi', 'Parking', 'Tour Desk'],
      featured: false
    }
  ];

  useEffect(() => {
    setHotels(hotelDatabase);
  }, []);

  useEffect(() => {
    let filtered = hotels.filter(hotel => {
      const cityMatch = selectedCity === 'All' || hotel.city === selectedCity;
      const priceMatch = hotel.price >= priceRange[0] && hotel.price <= priceRange[1];
      const ratingMatch = hotel.rating >= minRating;
      const searchMatch =
        searchQuery === '' ||
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.city.toLowerCase().includes(searchQuery.toLowerCase());

      return cityMatch && priceMatch && ratingMatch && searchMatch;
    });

    setFilteredHotels(filtered);
  }, [hotels, selectedCity, priceRange, minRating, searchQuery]);

  const cities = ['All', 'Marrakech', 'Essaouira', 'Fes', 'Ait Benhaddou'];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Luxury Hotels in Morocco</h1>
        <p>Discover the finest accommodations across Morocco's most exotic destinations</p>
      </div>

      <div className={styles.contentWrapper}>
        <aside className={styles.sidebar}>
          <div className={styles.filterSection}>
            <h3>Search Hotels</h3>
            <input
              type="text"
              placeholder="Search by name or city..."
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
            <h3>Price Range</h3>
            <div className={styles.priceRange}>
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange[0]}
                onChange={e => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className={styles.slider}
              />
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className={styles.slider}
              />
              <p className={styles.priceText}>
                ${priceRange[0]} - ${priceRange[1]}/night
              </p>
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
              setPriceRange([0, 500]);
              setMinRating(0);
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </aside>

        <main className={styles.hotelGrid}>
          {filteredHotels.length > 0 ? (
            <>
              <div className={styles.resultCount}>
                Found {filteredHotels.length} hotel{filteredHotels.length !== 1 ? 's' : ''}
              </div>
              <div className={styles.grid}>
                {filteredHotels.map(hotel => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            </>
          ) : (
            <div className={styles.noResults}>
              <p>No hotels found matching your criteria.</p>
              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSelectedCity('All');
                  setPriceRange([0, 500]);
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

export default Hotels;
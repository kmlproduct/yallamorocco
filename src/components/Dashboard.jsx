import { useState } from 'react';
import { hotelDatabase } from '../data/hotelData';
import { restaurantDatabase } from '../data/restaurantData';
import styles from './Dashboard.module.css';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('hotels');

  const featuredHotels = hotelDatabase.filter(h => h.featured).slice(0, 2);
  const featuredRestaurants = restaurantDatabase.filter(r => r.featured).slice(0, 2);

  return (
    <div className={styles.dashboardSidebar}>
      <div className={styles.header}>
        <h2>✨ Featured</h2>
        <p>Best of Morocco</p>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabButton} ${activeTab === 'hotels' ? styles.active : ''}`}
          onClick={() => setActiveTab('hotels')}
        >
          🏨 Hotels
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === 'restaurants' ? styles.active : ''}`}
          onClick={() => setActiveTab('restaurants')}
        >
          🍽️ Dine
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'hotels' && (
          <div className={styles.list}>
            {featuredHotels.map(hotel => (
              <div key={hotel.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <img src={hotel.image} alt={hotel.name} />
                </div>
                <div className={styles.itemContent}>
                  <h4>{hotel.name}</h4>
                  <p className={styles.itemLocation}>{hotel.city}</p>
                  <div className={styles.itemRating}>
                    <span>⭐ {hotel.rating}</span>
                    <span className={styles.itemPrice}>${hotel.price}/night</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'restaurants' && (
          <div className={styles.list}>
            {featuredRestaurants.map(restaurant => (
              <div key={restaurant.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <img src={restaurant.image} alt={restaurant.name} />
                </div>
                <div className={styles.itemContent}>
                  <h4>{restaurant.name}</h4>
                  <p className={styles.itemLocation}>{restaurant.city}</p>
                  <div className={styles.itemRating}>
                    <span>⭐ {restaurant.rating}</span>
                    <span className={styles.itemPrice}>~${restaurant.avgPrice}/person</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

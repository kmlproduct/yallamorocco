import styles from "./RestaurantCard.module.css";

function RestaurantCard({ restaurant }) {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  const getPriceRange = (priceLevel) => {
    return "$".repeat(priceLevel);
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.restaurantImage} />
        <div className={styles.badge}>{restaurant.cuisine}</div>
        {restaurant.featured && <div className={styles.featuredBadge}>Featured</div>}
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.restaurantName}>{restaurant.name}</h3>

        <div className={styles.ratingContainer}>
          <div className={styles.stars}>{renderStars(restaurant.rating)}</div>
          <span className={styles.ratingText}>
            {restaurant.rating}/5 ({restaurant.reviews} reviews)
          </span>
        </div>

        <p className={styles.location}>📍 {restaurant.city}</p>

        <p className={styles.description}>{restaurant.description}</p>

        <div className={styles.detailsContainer}>
          <div className={styles.detail}>
            <span className={styles.priceRange}>{getPriceRange(restaurant.priceLevel)}</span>
            <span className={styles.priceText}>Price Range</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.specialty}>{restaurant.specialty}</span>
            <span className={styles.specialtyText}>Specialty</span>
          </div>
        </div>

        <div className={styles.amenitiesContainer}>
          <h4>Features:</h4>
          <div className={styles.amenities}>
            {restaurant.features.map((feature, idx) => (
              <span key={idx} className={styles.amenity}>
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.priceContainer}>
          <span className={styles.price}>Avg. ${restaurant.avgPrice}/person</span>
          <button className={styles.reserveBtn}>Reserve Table</button>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;
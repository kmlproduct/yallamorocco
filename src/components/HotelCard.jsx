import styles from "./HotelCard.module.css";

function HotelCard({ hotel }) {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={hotel.image} alt={hotel.name} className={styles.hotelImage} />
        <div className={styles.badge}>{hotel.type}</div>
        {hotel.featured && <div className={styles.featuredBadge}>Featured</div>}
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.hotelName}>{hotel.name}</h3>

        <div className={styles.ratingContainer}>
          <div className={styles.stars}>{renderStars(hotel.rating)}</div>
          <span className={styles.ratingText}>
            {hotel.rating}/5 ({hotel.reviews} reviews)
          </span>
        </div>

        <p className={styles.location}>📍 {hotel.city}</p>

        <p className={styles.description}>{hotel.description}</p>

        <div className={styles.amenitiesContainer}>
          <h4>Amenities:</h4>
          <div className={styles.amenities}>
            {hotel.amenities.map((amenity, idx) => (
              <span key={idx} className={styles.amenity}>
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.priceContainer}>
          <span className={styles.price}>${hotel.price}/night</span>
          <button className={styles.bookBtn}>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
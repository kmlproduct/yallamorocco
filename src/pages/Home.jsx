import { useState, useEffect } from 'react';
import { fetchMoroccoImages, getImageLabels, FALLBACK_IMAGES } from '../services/imageService';
import Dashboard from '../components/Dashboard';
import styles from "./Home.module.css";

function Home() {
  const [currentImage, setCurrentImage] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLabels] = useState(getImageLabels());

  // Fetch images on component mount
  useEffect(() => {
    const loadImages = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedImages = await fetchMoroccoImages();
        setImages(fetchedImages);
        setCurrentImage(fetchedImages[0]);
      } catch (err) {
        console.error('Failed to load images:', err);
        setError('Failed to load images');
        // Use fallback images
        setImages(FALLBACK_IMAGES);
        setCurrentImage(FALLBACK_IMAGES[0]);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  // Rotate images every 5 seconds
  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImage(prev => {
        const currentIndex = images.indexOf(prev);
        const nextIndex = (currentIndex + 1) % images.length;
        return images[nextIndex];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [images]);

  const handleImageClick = (imageIndex) => {
    setCurrentImage(images[imageIndex]);
  };

  return (
    <>
      <div className={styles.homeWrapper}>
        {/* LEFT SIDE - Hero Image with Carousel */}
        <div className={styles.container} style={{ backgroundImage: `url(${currentImage})` }}>
          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading beautiful Morocco...</p>
              <small className={styles.loadingHint}>
                Fetching luxury riads, stadiums, cuisine & landscapes
              </small>
            </div>
          )}

          {!loading && (
            <>
              <h1>Morocco Fan Guide 2030</h1>
              <p>Your smart guide for the World Cup in Morocco</p>

              <div className={styles.imageIndicators}>
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`${styles.indicator} ${
                      image === currentImage ? styles.active : ''
                    }`}
                    onClick={() => handleImageClick(index)}
                  />
                ))}
              </div>

              <div className={styles.imageLabels}>
                {images.map((image, index) => (
                  <span
                    key={index}
                    className={`${styles.label} ${
                      image === currentImage ? styles.active : ''
                    }`}
                    onClick={() => handleImageClick(index)}
                  >
                    {imageLabels[index] || `Image ${index + 1}`}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* RIGHT SIDE - Dashboard Sidebar */}
        <Dashboard />
      </div>
    </>
  );
}

export default Home;
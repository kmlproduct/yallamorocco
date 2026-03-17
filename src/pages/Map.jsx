import { useState, useEffect, useRef } from 'react';
import styles from './Map.module.css';
import Navbar from '../components/Navbar';

// Check if leaflet is loaded from CDN
const useLeaflet = () => {
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    // Check if Leaflet is already loaded
    if (window.L) {
      setMapReady(true);
      return;
    }

    // Load Leaflet CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    document.head.appendChild(link);

    // Load Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    script.async = true;
    script.onload = () => setMapReady(true);
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, []);

  return mapReady;
};

function Map() {
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const mapReady = useLeaflet();

  // Moroccan stadiums
  const stadiums = [
    {
      id: 1,
      name: 'Stade Mohammed V',
      city: 'Casablanca',
      lat: 33.5731,
      lng: -7.5898,
      team: 'Raja Club Athletic',
      capacity: '52,000',
      color: '#00AA44'
    },
    {
      id: 2,
      name: 'Stade Moulay Abdellah',
      city: 'Rabat',
      lat: 34.0209,
      lng: -6.8416,
      team: 'FAR Rabat',
      capacity: '45,000',
      color: '#FF0000'
    },
    {
      id: 3,
      name: 'Stade de Fès',
      city: 'Fez',
      lat: 34.064,
      lng: -5.0017,
      team: 'FUS Fès',
      capacity: '40,000',
      color: '#0000FF'
    },
    {
      id: 4,
      name: 'Stade de Marrakech',
      city: 'Marrakech',
      lat: 31.629,
      lng: -8.009,
      team: 'Kawkab Marrakech',
      capacity: '35,000',
      color: '#FFD700'
    },
    {
      id: 5,
      name: 'Stade de Tanger',
      city: 'Tangier',
      lat: 35.7595,
      lng: -5.8340,
      team: 'Tanger FC',
      capacity: '30,000',
      color: '#FF6B35'
    },
    {
      id: 6,
      name: 'Stade de Meknes',
      city: 'Meknes',
      lat: 33.8944,
      lng: -5.5453,
      team: 'AS Meknes',
      capacity: '38,000',
      color: '#8B0000'
    }
  ];

  useEffect(() => {
    if (!mapReady || !mapContainer.current) return;

    const L = window.L;

    // Initialize map centered on Morocco
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapContainer.current).setView([31.7917, -7.0926], 6);

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(mapInstance.current);
    }

    // Clear existing markers
    mapInstance.current.eachLayer(layer => {
      if (layer instanceof L.Marker) {
        mapInstance.current.removeLayer(layer);
      }
    });

    // Add markers for filtered stadiums
    const filteredStadiums = searchQuery
      ? stadiums.filter(
          s =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.city.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : stadiums;

    filteredStadiums.forEach(stadium => {
      const L = window.L;
      const marker = L.circleMarker([stadium.lat, stadium.lng], {
        radius: 8,
        fillColor: stadium.color,
        color: '#333',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      })
        .bindPopup(
          `<div class="${styles.popup}">
            <h3>${stadium.name}</h3>
            <p><strong>Team:</strong> ${stadium.team}</p>
            <p><strong>City:</strong> ${stadium.city}</p>
            <p><strong>Capacity:</strong> ${stadium.capacity}</p>
          </div>`
        )
        .on('click', () => setSelectedLocation(stadium))
        .addTo(mapInstance.current);
    });
  }, [mapReady, searchQuery]);

  return (
    
      <div className={styles.mapContainer}>
        <Navbar/>
      <div className={styles.header}>
        <h1>Morocco Football Stadiums Map</h1>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search by stadium, team, or city..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            />
        </div>
      </div>

      <div className={styles.content}>
        <div ref={mapContainer} className={styles.map} />

        <div className={styles.sidebar}>
          <h2>Stadiums</h2>
          <div className={styles.stadiumList}>
            {searchQuery
              ? stadiums
              .filter(
                  s =>
                    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  s.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  s.city.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map(stadium => (
                    <div
                    key={stadium.id}
                    className={`${styles.stadiumItem} ${
                        selectedLocation?.id === stadium.id ? styles.active : ''
                    }`}
                    onClick={() => {
                        setSelectedLocation(stadium);
                        mapInstance.current?.setView([stadium.lat, stadium.lng], 10);
                    }}
                    >
                      <div className={styles.stadiumColor} style={{ background: stadium.color }} />
                      <div className={styles.stadiumInfo}>
                        <h4>{stadium.name}</h4>
                        <p>{stadium.team}</p>
                      </div>
                    </div>
                  ))
                  : stadiums.map(stadium => (
                      <div
                      key={stadium.id}
                      className={`${styles.stadiumItem} ${
                          selectedLocation?.id === stadium.id ? styles.active : ''
                        }`}
                        onClick={() => {
                            setSelectedLocation(stadium);
                            mapInstance.current?.setView([stadium.lat, stadium.lng], 10);
                        }}
                        >
                    <div className={styles.stadiumColor} style={{ background: stadium.color }} />
                    <div className={styles.stadiumInfo}>
                      <h4>{stadium.name}</h4>
                      <p>{stadium.team}</p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
                
      </div>

      {selectedLocation && (
        <div className={styles.detailsPanel}>
          <button
            className={styles.closeBtn}
            onClick={() => setSelectedLocation(null)}
          >
            ✕
          </button>
          <h3>{selectedLocation.name}</h3>
          <div className={styles.details}>
            <p>
              <strong>Team:</strong> {selectedLocation.team}
            </p>
            <p>
              <strong>City:</strong> {selectedLocation.city}
            </p>
            <p>
              <strong>Capacity:</strong> {selectedLocation.capacity}
            </p>
            <p>
              <strong>Coordinates:</strong> {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Map;
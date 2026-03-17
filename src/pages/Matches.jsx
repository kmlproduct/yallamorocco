import { useState, useEffect } from 'react';
import { fetchMatches } from '../services/api';
import styles from './Matches.module.css';
import MatchCard from '../components/MatchCard';

function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadMatches = async () => {
      try {
        setLoading(true);
        const data = await fetchMatches(1); // Morocco team ID
        
        // Flatten all matches from the nested structure
        const allMatches = [];
        
        if (Array.isArray(data.data)) {
          data.data.forEach(stage => {
            // Fixtures directly in stage
            if (stage.fixtures && Array.isArray(stage.fixtures)) {
              allMatches.push(...stage.fixtures);
            }
            
            // Fixtures in aggregates
            if (stage.aggregates && Array.isArray(stage.aggregates)) {
              stage.aggregates.forEach(aggregate => {
                if (aggregate.fixtures && Array.isArray(aggregate.fixtures)) {
                  allMatches.push(...aggregate.fixtures);
                }
              });
            }
            
            // Fixtures in rounds
            if (stage.rounds && Array.isArray(stage.rounds)) {
              stage.rounds.forEach(round => {
                if (round.fixtures && Array.isArray(round.fixtures)) {
                  allMatches.push(...round.fixtures);
                }
              });
            }
          });
        }
        
        // Sort matches by date (newest first)
        allMatches.sort((a, b) => new Date(b.starting_at) - new Date(a.starting_at));
        
        setMatches(allMatches);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch matches. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, []);

  // Filter matches based on status
  const getFilteredMatches = () => {
    if (filter === 'all') return matches;
    if (filter === 'finished') return matches.filter(m => m.state_id === 5 || m.state_id === 8);
    if (filter === 'upcoming') return matches.filter(m => m.state_id === 1);
    if (filter === 'live') return matches.filter(m => m.state_id === 4);
    return matches;
  };

  const filteredMatches = getFilteredMatches();

  if (loading) {
    return <div className={styles.container}><p className={styles.loading}>Loading matches...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.error}>{error}</p></div>;
  }

  return (
    <div className={styles.container}>
      <h1>Morocco Football League Matches</h1>
      <div className={styles.filterBar}>
        <button 
          className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`} 
          onClick={() => setFilter('all')}
        >
          All Matches ({matches.length})
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'upcoming' ? styles.active : ''}`} 
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'live' ? styles.active : ''}`} 
          onClick={() => setFilter('live')}
        >
          Live
        </button>
        <button 
          className={`${styles.filterBtn} ${filter === 'finished' ? styles.active : ''}`} 
          onClick={() => setFilter('finished')}
        >
          Finished
        </button>
      </div>
      <div className={styles.matchesGrid}>
        {filteredMatches.length > 0 ? (
          filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        ) : (
          <p className={styles.noMatches}>No {filter !== 'all' ? filter : ''} matches available.</p>
        )}
      </div>
    </div>
  );
}

export default Matches;
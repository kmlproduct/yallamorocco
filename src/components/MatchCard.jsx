import styles from "./MatchCard.module.css";

function MatchCard({ match }) {
  if (!match) return null;

  // Extract match details from SportMonks API response
  const homeTeam = match.participants?.find(p => p.meta?.location === 'home')?.name || 'TBD';
  const awayTeam = match.participants?.find(p => p.meta?.location === 'away')?.name || 'TBD';
  
  // Extract final score from scores array (type_id 1525 is current)
  const homeScore = match.scores?.find(s => s.participant_id === match.participants?.find(p => p.meta?.location === 'home')?.id && s.type_id === 1525)?.score?.goals;
  const awayScore = match.scores?.find(s => s.participant_id === match.participants?.find(p => p.meta?.location === 'away')?.id && s.type_id === 1525)?.score?.goals;
  
  const date = new Date(match.starting_at).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  const time = new Date(match.starting_at).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  const venue = match.venue?.name || 'TBA';
  
  // Determine match status
  let status = 'Upcoming';
  if (match.state_id === 5) status = 'Finished';
  else if (match.state_id === 8) status = 'Penalties';
  else if (match.state_id === 4) status = 'Live';

  const scoreDisplay = homeScore !== undefined && awayScore !== undefined ? `${homeScore} - ${awayScore}` : null;

  return (
    <div className={styles.card}>
      <div className={styles.status}>{status}</div>
      <div className={styles.matchName}>{match.name}</div>
      <div className={styles.teams}>
        <div className={styles.team}>
          <span className={styles.teamName}>{homeTeam}</span>
          {scoreDisplay && <span className={styles.score}>{homeScore}</span>}
        </div>
        <div className={styles.vs}>vs</div>
        <div className={styles.team}>
          {scoreDisplay && <span className={styles.score}>{awayScore}</span>}
          <span className={styles.teamName}>{awayTeam}</span>
        </div>
      </div>
      <div className={styles.details}>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Time:</strong> {time}</p>
        <p><strong>Venue:</strong> {venue}</p>
        {match.result_info && <p className={styles.result}><strong>Result:</strong> {match.result_info}</p>}
      </div>
    </div>
  );
}

export default MatchCard;
import axios from 'axios';

const API_BASE_URL = 'https://api.sportmonks.com/v3/football';

// SportMonks API requires an API key. Get one from https://sportmonks.com/
const API_KEY = 'YOUR_API_KEY_HERE';

// Mock data - Morocco football matches
const MOCK_DATA = {
  "data": [
    {
      "id": 77476879,
      "name": "Moroccan League Season 2025-2026",
      "fixtures": [
        {
          "id": 19427155,
          "name": "Raja Club Athletic vs Wydad Athletic Club",
          "starting_at": "2026-03-20 20:00:00",
          "state_id": 5,
          "result_info": "Raja won 2-1",
          "venue": { "name": "Stade Mohammed V" },
          "participants": [
            { "id": 1, "name": "Raja Club Athletic", "meta": { "location": "home" } },
            { "id": 2, "name": "Wydad Athletic Club", "meta": { "location": "away" } }
          ],
          "scores": [
            { "participant_id": 1, "type_id": 1525, "score": { "goals": 2 } },
            { "participant_id": 2, "type_id": 1525, "score": { "goals": 1 } }
          ]
        },
        {
          "id": 19427206,
          "name": "FAR Rabat vs FUS Fès",
          "starting_at": "2026-04-10 18:30:00",
          "state_id": 1,
          "result_info": null,
          "venue": { "name": "Stade Moulay Abdellah" },
          "participants": [
            { "id": 3, "name": "FAR Rabat", "meta": { "location": "home" } },
            { "id": 4, "name": "FUS Fès", "meta": { "location": "away" } }
          ],
          "scores": []
        },
        {
          "id": 19427721,
          "name": "Difaâ el Jadida vs Knouz Agadir",
          "starting_at": "2026-03-25 19:00:00",
          "state_id": 4,
          "result_info": "Live - 1-1",
          "venue": { "name": "Stade de Jadida" },
          "participants": [
            { "id": 5, "name": "Difaâ el Jadida", "meta": { "location": "home" } },
            { "id": 6, "name": "Knouz Agadir", "meta": { "location": "away" } }
          ],
          "scores": [
            { "participant_id": 5, "type_id": 1525, "score": { "goals": 1 } },
            { "participant_id": 6, "type_id": 1525, "score": { "goals": 1 } }
          ]
        }
      ]
    }
  ]
};

// Fetch matches for Morocco teams
export const fetchMatches = async (teamId = 1) => {
  // If API key is not set, use mock data
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('⚠️ Using mock Morocco match data. To use real data, add your SportMonks API key.');
    return MOCK_DATA;
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/schedules/teams/${teamId}`, {
      params: {
        api_token: API_KEY,
        include: 'participants,scores,venue'
      }
    });
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    
    // Log detailed error info
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }

    // Check for specific errors
    if (error.response?.status === 401 || error.response?.status === 403) {
      throw new Error('❌ API Key invalid. Add your SportMonks API key to src/services/api.jsx');
    } else if (error.response?.status === 404) {
      throw new Error('❌ Team not found.');
    } else if (error.response?.status === 429) {
      throw new Error('❌ Too many requests. Please wait and try again.');
    } else if (error.code === 'ERR_NETWORK' || error.message.includes('Network')) {
      console.warn('Network error detected. Using mock data instead.');
      return MOCK_DATA;
    }
    
    // Fallback to mock data on any error
    console.warn('Using mock data due to error:', error.message);
    return MOCK_DATA;
  }
};

export default {
  fetchMatches,
};

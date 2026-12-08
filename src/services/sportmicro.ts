const API_BASE_URL = 'https://baseball.sportmicro.com';

export const fetchLiveScores = async () => {
  const response = await fetch(`${API_BASE_URL}/matches-live`, {
    headers: {
      // Authorization header is set here
      'Authorization': `Bearer ${process.env.SPORTMICRO_API_KEY}`
    }
  });
  // Handle response accordingly
  if (!response.ok) {
    console.error('Network response was not ok', response.statusText);
    return null;
  }
  return await response.json();
};
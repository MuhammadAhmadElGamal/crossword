import { API_URL, API_KEY } from './config.js';

export default async function fetchPuzzle() {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'x-api-key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const payload = await response.json();
  return payload?.data ?? payload;
}

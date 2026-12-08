import { fetchLiveScores } from '../services/sportmicro';

describe('Sportmicro API Tests', () => {
    it('fetches live scores successfully', async () => {
        const scores = await fetchLiveScores();
        expect(scores).toBeDefined();
        if (scores) {
          expect(Array.isArray(scores)).toBe(true);
        }
    });
});
import { useState, useEffect, useCallback } from 'react';
import { getMortgageRate } from '../services/mortgageApi';

export const useMortgageRate = (rateProvider = 'fred', ttlMinutes = 60) => {
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchRate = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMortgageRate(rateProvider);
      setRate(data.rate);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch rate:', err);
    } finally {
      setLoading(false);
    }
  }, [rateProvider]);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchRate();
    }, ttlMinutes * 60 * 1000);

    return () => clearInterval(interval);
  }, [fetchRate, ttlMinutes]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchRate();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [fetchRate]);

  return { rate, loading, error, lastUpdated, refetch: fetchRate };
};
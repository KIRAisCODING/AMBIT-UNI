import { useState, useEffect, useCallback, useRef } from 'react';
import { AnalyticsResponse } from '../types';
import { apiClient } from '../lib/apiClient';
import { useQuerySubscriber } from '../context/QueryCoordinator';

export function useAnalytics(timeRange: string = '7days') {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestVersion = useRef(0);
  const fetchAnalytics = useCallback(async () => {
    const version = ++requestVersion.current;
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiClient.get<AnalyticsResponse>('/api/analytics', {
        params: { timeRange },
      });
      if (version === requestVersion.current) setAnalyticsData(data);
    } catch (error) {
      if (version === requestVersion.current) {
        console.error('Failed to load analytics:', error);
        setError(error instanceof Error ? error.message : 'Failed to load analytics');
      }
    } finally {
      if (version === requestVersion.current) setIsLoading(false);
    }
  }, [timeRange]);

  useEffect(() => {
    void fetchAnalytics();
  }, [fetchAnalytics]);

  useQuerySubscriber('analytics', fetchAnalytics);

  return {
    analyticsData,
    isLoading,
    error,
    refreshAnalytics: fetchAnalytics,
  };
}

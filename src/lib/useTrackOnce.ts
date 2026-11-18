import { useEffect, useRef } from 'react';
import { track, type MetricInput } from './api';

/**
 * Records a metric once per mounted component and per distinct value
 * (StrictMode's double effect run included). Pass null to skip.
 */
export function useTrackOnce(metric: MetricInput | null): void {
  const sent = useRef<string | null>(null);
  const key = metric ? JSON.stringify(metric) : null;
  useEffect(() => {
    if (!key || sent.current === key) return;
    sent.current = key;
    track(JSON.parse(key) as MetricInput);
  }, [key]);
}

// web/src/hooks/useTaxCalculation.ts
import { useState, useEffect, useRef } from 'react';
import type { TaxCalculationRequest, TaxCalculationResponse } from '../types/tax';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

export function useTaxCalculation(request: TaxCalculationRequest | null) {
  const [result, setResult] = useState<TaxCalculationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!request) {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (abortRef.current) abortRef.current.abort();
      setResult(null);
      setError(null);
      setLoading(false);
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/api/tax/calculate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(request),
          signal: abortRef.current.signal,
        });
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        const data: TaxCalculationResponse = await res.json();
        setResult(data);
      } catch (e) {
        if (e instanceof Error && e.name === 'AbortError') return;
        setError(e instanceof Error ? e.message : 'Unknown error');
        setResult(null);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [request?.annualSalary, request?.includeAcc, request?.kiwiSaverRate]);

  return { result, loading, error };
}

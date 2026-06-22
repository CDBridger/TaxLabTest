import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { TaxCalculationRequest, TaxCalculationResponse } from '../types/tax';
import { API_URL } from '../constants';

async function fetchTaxCalculation(
  request: TaxCalculationRequest,
  signal: AbortSignal,
): Promise<TaxCalculationResponse> {
  const res = await fetch(`${API_URL}/api/tax/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
    signal,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function useTaxCalculation(request: TaxCalculationRequest | null) {
  const [debouncedRequest, setDebouncedRequest] = useState(request);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedRequest(request), 300);
    return () => clearTimeout(timer);
  }, [request?.annualSalary, request?.includeAcc, request?.kiwiSaverRate]);

  const { data, isFetching, error } = useQuery({
    queryKey: ['tax', debouncedRequest],
    queryFn: ({ signal }) => fetchTaxCalculation(debouncedRequest!, signal),
    enabled: !!debouncedRequest,
  });

  return {
    result: data ?? null,
    loading: isFetching,
    error: error instanceof Error ? error.message : error ? 'Unknown error' : null,
  };
}

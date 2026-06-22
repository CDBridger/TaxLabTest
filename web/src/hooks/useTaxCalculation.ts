import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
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
  if (!res.ok) throw new Error(`API error: ${res.status.toString()}`);
  return res.json() as Promise<TaxCalculationResponse>;
}

export function useTaxCalculation(request: TaxCalculationRequest | null) {
  const [debouncedRequest] = useDebounce(request, 300);

  const { data, isFetching, error } = useQuery({
    queryKey: ['tax', debouncedRequest],
    queryFn: ({ signal }) => {
      if (debouncedRequest === null) throw new Error('Query enabled but request is null');
      return fetchTaxCalculation(debouncedRequest, signal);
    },
    enabled: debouncedRequest !== null,
  });

  return {
    result: data ?? null,
    loading: isFetching,
    error: error instanceof Error ? error.message : null,
  };
}

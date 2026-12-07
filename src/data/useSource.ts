import { useQuery } from '@tanstack/react-query'
import type { DataSource } from './source'

/** The one hook dashboards use to read data. */
export function useSource<TData, TParams = void>(
  source: DataSource<TData, TParams>,
  ...[params]: TParams extends void ? [] : [TParams]
) {
  return useQuery({
    queryKey: [source.id, params ?? null],
    queryFn: ({ signal }) => source.load(params as TParams, signal),
    refetchInterval: source.refreshMs,
    staleTime: source.refreshMs ?? 5 * 60_000,
  })
}

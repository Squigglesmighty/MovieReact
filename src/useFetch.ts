import { useEffect, useState } from 'react'

interface State<T> {
  key: string
  data?: T
  error?: unknown
}

/** Loads data whenever `key` changes and cancels the old request. */
export function useFetch<T>(key: string, load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<State<T>>({ key })

  useEffect(() => {
    const controller = new AbortController()
    setState({ key })
    load(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ key, data }),
      (error: unknown) => !controller.signal.aborted && setState({ key, error }),
    )
    return () => controller.abort()
    // `load` is recreated on every render; `key` says when to reload.
  }, [key])

  // Never show the previous page's data while the new one loads.
  const current: State<T> = state.key === key ? state : { key }
  return { data: current.data, error: current.error, loading: !current.data && !current.error }
}

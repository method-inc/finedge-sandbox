import { useEffect, useState } from 'react'
import type { AccountData } from '../types/api'
import { formatCurrency } from '../utils/formatCurrency'

interface AccountSummaryProps {
  accountId: string
}

type FetchState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: AccountData }

export function AccountSummary({ accountId }: AccountSummaryProps) {
  const [state, setState] = useState<FetchState>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false

    setState({ status: 'loading' })

    fetch(`https://api.finedge-sandbox.internal/v1/accounts/${accountId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json() as Promise<AccountData>
      })
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data })
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            status: 'error',
            message: err instanceof Error ? err.message : 'Unknown error',
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [accountId])

  if (state.status === 'loading') {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
        <div className="h-8 bg-gray-200 rounded w-1/2" />
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <p className="text-sm font-medium text-red-700">Failed to load account</p>
        <p className="text-xs text-red-500 mt-1">{state.message}</p>
      </div>
    )
  }

  const { data } = state

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1">
        {data.accountId}
      </p>
      <p className="text-3xl font-bold text-gray-900 tabular-nums">
        {formatCurrency(data.balance, data.currency)}
      </p>
      <p className="text-xs text-gray-400 mt-2">Current balance</p>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Transaction, TransactionListResponse } from '../types/api'

export const useTransactionList = (accountId: string) => {
  const [transactions, setTransactions] = useState<Transaction[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)

    fetch(`/accounts/${accountId}/transactions`)
      .then((res) => {
        if (res.status === 401) {
          throw new Error('Unauthorised')
        }
        if (res.status === 404) {
          throw new Error('Account not found')
        }
        if (!res.ok) {
          throw new Error(`${res.status} ${res.statusText}`)
        }
        return res.json()
      })
      .then((json: TransactionListResponse) => {
        setTransactions(json.transactions)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [accountId])

  return { transactions, isLoading, error }
}
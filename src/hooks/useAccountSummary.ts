import { useState, useEffect } from 'react'
import { AccountData } from '../types/api'

export const useAccountSummary = (accountId: string) => {
  const [account, setAccount] = useState<AccountData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)

    fetch(`/api/accounts/${accountId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`${res.status} ${res.statusText}`)
        }
        return res.json()
      })
      .then((json: AccountData) => {
        setAccount(json)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [accountId])

  return { account, isLoading, error }
}
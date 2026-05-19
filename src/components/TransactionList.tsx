import type { JSX } from 'react'
import { Transaction } from '../types/api'
import { formatCurrency } from '../utils/formatCurrency'

interface TransactionListProps {
  transactions: Transaction[]
  isLoading: boolean
  error: string | null
}

export const TransactionList = ({
  transactions,
  isLoading,
  error,
}: TransactionListProps): JSX.Element => {
  if (isLoading) {
    return <p>Loading transactions...</p>
  }

  if (error !== null) {
    return <p className="error-message">{error}</p>
  }

  if (transactions.length === 0) {
    return <p>No transactions found.</p>
  }

  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          <th className="text-left px-4 py-2">Date</th>
          <th className="text-left px-4 py-2">Description</th>
          <th className="text-right px-4 py-2">Amount</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((transaction) => (
          <tr key={transaction.transactionId} className="border-t">
            <td className="px-4 py-3">{transaction.date}</td>
            <td className="px-4 py-3">{transaction.description}</td>
            <td className="px-4 py-3 text-right">
              {formatCurrency(transaction.amountPence, transaction.currency)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

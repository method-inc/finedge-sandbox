import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TransactionList } from './TransactionList'
import { Transaction } from '../types/api'

describe('TransactionList', () => {
  it('renders "Loading transactions..." when isLoading is true', () => {
    render(<TransactionList transactions={[]} isLoading={true} error={null} />)

    expect(screen.getByText('Loading transactions...')).toBeInTheDocument()
  })

  it('renders the error message in .error-message when error is not null', () => {
    render(
      <TransactionList
        transactions={[]}
        isLoading={false}
        error="Unable to load transactions."
      />,
    )

    const errorMessage = screen.getByText('Unable to load transactions.')
    expect(errorMessage).toBeInTheDocument()
    expect(errorMessage).toHaveClass('error-message')
  })

  it('renders "No transactions found." when transactions is an empty array', () => {
    render(<TransactionList transactions={[]} isLoading={false} error={null} />)

    expect(screen.getByText('No transactions found.')).toBeInTheDocument()
  })

  it('renders a row for each transaction with date, description, and formatted amount', () => {
    const transactions: Transaction[] = [
      {
        transactionId: 'txn_001',
        date: '2026-04-01',
        description: 'Coffee shop',
        amountPence: 450,
        currency: 'GBP',
        type: 'debit',
        reference: null,
      },
      {
        transactionId: 'txn_002',
        date: '2026-04-02',
        description: 'Grocery store',
        amountPence: 1250,
        currency: 'GBP',
        type: 'debit',
        reference: null,
      },
    ]

    render(<TransactionList transactions={transactions} isLoading={false} error={null} />)

    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(3)

    expect(screen.getByText('2026-04-01')).toBeInTheDocument()
    expect(screen.getByText('Coffee shop')).toBeInTheDocument()
    expect(screen.getByText('£4.50')).toBeInTheDocument()

    expect(screen.getByText('2026-04-02')).toBeInTheDocument()
    expect(screen.getByText('Grocery store')).toBeInTheDocument()
    expect(screen.getByText('£12.50')).toBeInTheDocument()
  })

  it('renders a negative formatted amount for debit transactions', () => {
    const transactions: Transaction[] = [
      {
        transactionId: 'txn_003',
        date: '2026-04-03',
        description: 'Refund',
        amountPence: -450,
        currency: 'GBP',
        type: 'refund',
        reference: null,
      },
    ]

    render(<TransactionList transactions={transactions} isLoading={false} error={null} />)

    expect(screen.getByText('2026-04-03')).toBeInTheDocument()
    expect(screen.getByText('Refund')).toBeInTheDocument()
    expect(screen.getByText('-£4.50')).toBeInTheDocument()
  })
})
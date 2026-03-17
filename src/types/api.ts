// FinEdge Accounts API — TypeScript types
// Generated from OpenAPI schema at /docs/api/openapi.yaml

export type Currency = 'GBP' | 'USD' | 'EUR'

export type TransactionType = 'debit' | 'credit' | 'refund'

export type AccountType = 'CURRENT' | 'SAVINGS' | 'ISA'

export interface Transaction {
  transactionId: string
  date: string // format: date, e.g. "2025-03-01"
  description: string
  amountPence: number // integer, minor units (pence). positive=credit, negative=debit
  currency: Currency
  type: TransactionType
  reference: string | null
}

export interface TransactionListResponse {
  accountId: string
  retrievedAt: string // ISO 8601 datetime
  transactions: Transaction[]
}

export interface AccountData {
  accountId: string
  balance: number // integer, minor units (pence)
  currency: Currency
}

export interface Account {
  accountId: string
  accountType: AccountType
  balancePence: number
}

import { http, HttpResponse } from 'msw'
import type { AccountData, Transaction, TransactionListResponse } from '../types/api'

const BASE_URL = 'https://api.finedge-sandbox.internal/v1'

const allTransactions: Transaction[] = [
  {
    transactionId: 'txn_001',
    date: '2025-03-14',
    description: 'Salary — Method Inc',
    amountPence: 350000,
    currency: 'GBP',
    type: 'credit',
    reference: 'SAL-MAR-25',
  },
  {
    transactionId: 'txn_002',
    date: '2025-03-13',
    description: 'TfL Contactless',
    amountPence: -375,
    currency: 'GBP',
    type: 'debit',
    reference: null,
  },
  {
    transactionId: 'txn_003',
    date: '2025-03-12',
    description: 'Tesco Superstore',
    amountPence: -8743,
    currency: 'GBP',
    type: 'debit',
    reference: null,
  },
  {
    transactionId: 'txn_004',
    date: '2025-03-11',
    description: 'Netflix',
    amountPence: -1799,
    currency: 'GBP',
    type: 'debit',
    reference: 'NFLX-SUB',
  },
  {
    transactionId: 'txn_005',
    date: '2025-03-10',
    description: 'Amazon Marketplace',
    amountPence: -4299,
    currency: 'GBP',
    type: 'debit',
    reference: null,
  },
  {
    transactionId: 'txn_006',
    date: '2025-03-09',
    description: 'Refund — Amazon Marketplace',
    amountPence: 4299,
    currency: 'GBP',
    type: 'refund',
    reference: 'REF-ORD-8821',
  },
  {
    transactionId: 'txn_007',
    date: '2025-03-08',
    description: 'Electricity — Octopus Energy',
    amountPence: -9200,
    currency: 'GBP',
    type: 'debit',
    reference: 'OCT-MAR-25',
  },
  {
    transactionId: 'txn_008',
    date: '2025-03-07',
    description: 'Costa Coffee',
    amountPence: -495,
    currency: 'GBP',
    type: 'debit',
    reference: null,
  },
]

export const handlers = [
  http.get(`${BASE_URL}/accounts/:accountId`, ({ params }) => {
    const { accountId } = params as { accountId: string }

    if (accountId === 'acc_not_found') {
      return HttpResponse.json({ error: 'Account not found' }, { status: 404 })
    }

    const account: AccountData = {
      accountId,
      balance: 247856, // £2,478.56
      currency: 'GBP',
    }

    return HttpResponse.json(account)
  }),

  http.get(`${BASE_URL}/accounts/:accountId/transactions`, ({ params, request }) => {
    const { accountId } = params as { accountId: string }
    const url = new URL(request.url)
    const limit = Math.min(parseInt(url.searchParams.get('limit') ?? '5', 10), 50)

    if (accountId === 'acc_not_found') {
      return HttpResponse.json({ error: 'Account not found' }, { status: 404 })
    }

    const response: TransactionListResponse = {
      accountId,
      retrievedAt: new Date().toISOString(),
      transactions: allTransactions.slice(0, limit),
    }

    return HttpResponse.json(response)
  }),
]

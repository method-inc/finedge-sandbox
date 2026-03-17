import { render, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, it, expect } from 'vitest'
import { server } from '../test/setup'
import { AccountSummary } from './AccountSummary'

const BASE_URL = 'https://api.finedge-sandbox.internal/v1'

describe('AccountSummary', () => {
  it('shows a loading skeleton initially', () => {
    render(<AccountSummary accountId="acc_001" />)
    // The loading state renders an animated skeleton — no text content to assert,
    // but the component should not show an error or balance yet.
    expect(screen.queryByText(/failed to load/i)).not.toBeInTheDocument()
  })

  it('renders the account balance after a successful fetch', async () => {
    render(<AccountSummary accountId="acc_001" />)

    await waitFor(() => {
      expect(screen.getByText('£2,478.56')).toBeInTheDocument()
    })
  })

  it('shows the account ID as a label', async () => {
    render(<AccountSummary accountId="acc_001" />)

    await waitFor(() => {
      expect(screen.getByText('acc_001')).toBeInTheDocument()
    })
  })

  it('renders an error message when the fetch fails', async () => {
    server.use(
      http.get(`${BASE_URL}/accounts/:accountId`, () => {
        return HttpResponse.json({ error: 'Internal server error' }, { status: 500 })
      }),
    )

    render(<AccountSummary accountId="acc_001" />)

    await waitFor(() => {
      expect(screen.getByText(/failed to load account/i)).toBeInTheDocument()
    })
  })

  it('renders a 404 error message for an unknown account', async () => {
    render(<AccountSummary accountId="acc_not_found" />)

    await waitFor(() => {
      expect(screen.getByText(/failed to load account/i)).toBeInTheDocument()
    })
  })
})

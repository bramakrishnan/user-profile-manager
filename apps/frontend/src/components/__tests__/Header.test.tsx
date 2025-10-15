import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Header, { } from '../Header'
import AuthContext, { AuthProvider } from '@/auth/AuthContext'

// helper to render Header within AuthProvider and Router
function renderHeader() {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <Header />
      </AuthProvider>
    </BrowserRouter>
  )
}

describe('Header visibility', () => {
  it('shows Login and Sign up when not authenticated', async () => {
    renderHeader()
    // since AuthProvider simulates loading, wait for links to appear
    const logins = await screen.findAllByText(/Login/i)
    const signups = await screen.findAllByText(/Sign up/i)
    expect(logins.length).toBeGreaterThanOrEqual(1)
    expect(signups.length).toBeGreaterThanOrEqual(1)
    expect(screen.queryAllByText(/Dashboard/i).length).toBe(0)
  })

  it('shows auth links after login and hides login/signup', async () => {
    // render Header with a pre-filled authenticated context to avoid network
    const fakeUser = { id: '1', name: 'Test User', email: 't@example.com' }
    render(
      <BrowserRouter>
        <AuthContext.Provider value={{ user: fakeUser, loading: false, login: async () => {}, logout: () => {} }}>
          <Header />
        </AuthContext.Provider>
      </BrowserRouter>
    )

    // auth links should be present
    expect(screen.getAllByText(/Dashboard/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.queryAllByText(/Login/i).length).toBe(0)
  })

  it('mobile menu toggles and reveals items', () => {
    renderHeader()
    const btn = screen.getByRole('button', { name: /Open main menu/i })
    fireEvent.click(btn)
    const homes = screen.getAllByText(/Home/i)
    expect(homes.length).toBeGreaterThanOrEqual(1)
  })
})

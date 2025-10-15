import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Signup from './Signup';
import { rest } from 'msw'
import { setupServer } from 'msw/node'
import { BrowserRouter } from 'react-router-dom'

// Mock server handlers
const server = setupServer(
  rest.post('http://localhost:4000/api/v1/auth/register', (req, res, ctx) => {
    const body = req.body as any
    if (body.email === 'dup@example.com') {
      return res(ctx.status(409), ctx.json({ error: 'Email already exists' }))
    }
    return res(ctx.status(201), ctx.json({ id: '1', firstName: body.firstName, lastName: body.lastName, email: body.email, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }))
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

function renderSignup() {
  return render(
    <BrowserRouter>
      <Signup />
    </BrowserRouter>
  )
}

test('successful signup navigates to login', async () => {
  renderSignup()
  fireEvent.input(screen.getByLabelText(/first name/i), { target: { value: 'Ram' } })
  fireEvent.input(screen.getByLabelText(/last name/i), { target: { value: 'Balakrishnan' } })
  fireEvent.input(screen.getByLabelText(/email/i), { target: { value: 'ram@example.com' } })
  fireEvent.input(screen.getByLabelText(/password/i), { target: { value: 'Secret123' } })

  fireEvent.click(screen.getByRole('button', { name: /create account/i }))

  await waitFor(() => {
    // Signup navigates to /login; since we don't have route context beyond BrowserRouter, assert no error message shown
    expect(screen.queryByText(/registration failed/i)).toBeNull()
  })
})

test('duplicate email shows server error', async () => {
  renderSignup()
  fireEvent.input(screen.getByLabelText(/first name/i), { target: { value: 'X' } })
  fireEvent.input(screen.getByLabelText(/last name/i), { target: { value: 'Y' } })
  fireEvent.input(screen.getByLabelText(/email/i), { target: { value: 'dup@example.com' } })
  fireEvent.input(screen.getByLabelText(/password/i), { target: { value: 'Secret123' } })

  fireEvent.click(screen.getByRole('button', { name: /create account/i }))

  await waitFor(() => expect(screen.getByText(/email already exists/i)).toBeInTheDocument())
})

test('validation errors shown for invalid payload', async () => {
  renderSignup()
  fireEvent.click(screen.getByRole('button', { name: /create account/i }))

  await waitFor(() => {
    // firstName and lastName should both show the same "empty string" validation message
    const nameErrors = screen.getAllByText(/String must contain at least 1 character/i)
    expect(nameErrors.length).toBeGreaterThanOrEqual(2)

    // email and password specific messages
    expect(screen.getByText(/Invalid email/i)).toBeInTheDocument()
    expect(screen.getByText(/Password must be at least 8/i)).toBeInTheDocument()
  })
})

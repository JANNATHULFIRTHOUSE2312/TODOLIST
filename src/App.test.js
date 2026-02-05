import { render, screen } from '@testing-library/react'
import App from './App'

describe('Todo App Test Suite', () => {

  test('renders Todo title', () => {
    render(<App />)
    expect(screen.getByText(/todo/i)).toBeInTheDocument()
  })

  test('renders input box', () => {
    render(<App />)
    expect(
      screen.getByPlaceholderText(/currently typing/i)
    ).toBeInTheDocument()
  })

})

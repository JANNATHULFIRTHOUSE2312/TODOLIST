import { render, screen, fireEvent } from '@testing-library/react'
import TodoInput from '../components/TodoInput'

//MOCK the context
jest.mock('../context/TodoContext', () => ({
  useTodos: () => ({
    addTodo: jest.fn()
  })
}))

describe('TodoInput Component Test Suite', () => {

  test('renders input field', () => {
    render(<TodoInput />)

    expect(
      screen.getByPlaceholderText(/currently typing/i)
    ).toBeInTheDocument()
  })

  test('updates input value when typing', () => {
    render(<TodoInput />)

    const input = screen.getByPlaceholderText(/currently typing/i)

    fireEvent.change(input, { target: { value: 'Learn testing' } })

    expect(input.value).toBe('Learn testing')
  })

  test('calls addTodo on form submit and clears input', () => {
    const mockAddTodo = jest.fn()
    jest.spyOn(require('../context/TodoContext'), 'useTodos')
      .mockReturnValue({ addTodo: mockAddTodo })

    render(<TodoInput />)

    const input = screen.getByPlaceholderText(/currently typing/i)

    fireEvent.change(input, { target: { value: 'New task' } })
    fireEvent.submit(input)

    expect(mockAddTodo).toHaveBeenCalledWith('New task')
    expect(input.value).toBe('')
  })

})

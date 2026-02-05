import { render, screen, fireEvent } from '@testing-library/react'
import TodoList from '../components/TodoList'

jest.mock('../components/TodoItem', () => ({ todo }) => (
  <div data-testid="todo-item">{todo.text}</div>
))

// 🔴 Mock Todo Context
const mockSetFilter = jest.fn()
const mockClearCompleted = jest.fn()

const mockTodos = [
  { id: 1, text: 'Task one', completed: false },
  { id: 2, text: 'Task two', completed: true }
]

jest.mock('../context/TodoContext', () => ({
  useTodos: () => ({
    filteredTodos: mockTodos,
    todos: mockTodos,
    setFilter: mockSetFilter,
    clearCompleted: mockClearCompleted
  })
}))

describe('TodoList Component Test Suite', () => {

  test('renders todo items', () => {
    render(<TodoList />)

    const items = screen.getAllByTestId('todo-item')
    expect(items.length).toBe(2)
  })

  test('shows correct items left count', () => {
    render(<TodoList />)

    expect(screen.getByText(/1 items left/i)).toBeInTheDocument()
  })

  test('calls setFilter when filter buttons are clicked', () => {
    render(<TodoList />)

    fireEvent.click(screen.getByText('All'))
    expect(mockSetFilter).toHaveBeenCalledWith('all')

    fireEvent.click(screen.getByText('Active'))
    expect(mockSetFilter).toHaveBeenCalledWith('active')

    fireEvent.click(screen.getByText('Completed'))
    expect(mockSetFilter).toHaveBeenCalledWith('completed')
  })

  test('calls clearCompleted when button is clicked', () => {
    render(<TodoList />)

    fireEvent.click(screen.getByText(/clear completed/i))

    expect(mockClearCompleted).toHaveBeenCalled()
  })

})

import { render, screen, fireEvent } from '@testing-library/react'
import TodoItem from '../components/TodoItem'

//Mock Todo Context
const mockToggleTodo = jest.fn()
const mockDeleteTodo = jest.fn()

jest.mock('../context/TodoContext', () => ({
  useTodos: () => ({
    toggleTodo: mockToggleTodo,
    deleteTodo: mockDeleteTodo
  })
}))

describe('TodoItem Component Test Suite', () => {

  const todo = {
    id: 1,
    text: 'Learn testing',
    completed: false
  }

  test('renders todo text', () => {
    render(<TodoItem todo={todo} />)

    expect(screen.getByText('Learn testing')).toBeInTheDocument()
  })

  test('calls toggleTodo when todo text is clicked', () => {
    render(<TodoItem todo={todo} />)

    fireEvent.click(screen.getByText('Learn testing'))

    expect(mockToggleTodo).toHaveBeenCalledWith(1)
  })

  test('calls deleteTodo when delete button is clicked', () => {
    render(<TodoItem todo={todo} />)

    const deleteButton = screen.getByRole('button')

    fireEvent.click(deleteButton)

    expect(mockDeleteTodo).toHaveBeenCalledWith(1)
  })

  test('applies completed class when todo is completed', () => {
    const completedTodo = { ...todo, completed: true }

    render(<TodoItem todo={completedTodo} />)

    const todoText = screen.getByText('Learn testing')

    expect(todoText).toHaveClass('completed')
  })

})

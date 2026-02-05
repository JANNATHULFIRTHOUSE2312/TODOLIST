import { renderHook, act } from '@testing-library/react'
import { TodoProvider, useTodos } from '../context/TodoContext'

describe('TodoContext Test Suite', () => {

  test('adds a new todo', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    act(() => {
      result.current.addTodo('Learn Jest')
    })

    expect(result.current.todos.length).toBe(2)
    expect(result.current.todos[1].text).toBe('Learn Jest')
  })

  test('does not add empty todo', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    act(() => {
      result.current.addTodo('   ')
    })

    expect(result.current.todos.length).toBe(1)
  })

  test('toggles todo completion', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    const initialTodo = result.current.todos[0]

    act(() => {
      result.current.toggleTodo(initialTodo.id)
    })

    expect(result.current.todos[0].completed).toBe(false)
  })

  test('deletes a todo', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    const id = result.current.todos[0].id

    act(() => {
      result.current.deleteTodo(id)
    })

    expect(result.current.todos.length).toBe(0)
  })

  test('clears completed todos', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    act(() => {
      result.current.addTodo('Incomplete task')
    })

    act(() => {
      result.current.clearCompleted()
    })

    expect(result.current.todos.length).toBe(1)
    expect(result.current.todos[0].completed).toBe(false)
  })

  test('filters active todos', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider
    })

    act(() => {
      result.current.setFilter('active')
    })

    expect(result.current.filteredTodos.length).toBe(0)
  })

})

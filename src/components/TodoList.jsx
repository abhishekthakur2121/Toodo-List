import { useSelector, useDispatch } from 'react-redux'
import { setFilter, clearCompleted } from '../store/todoSlice'
import TodoItem from './TodoItem'

const TodoList = () => {
  const { todos, filter } = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length
  const completedTodosCount = todos.filter(todo => todo.completed).length

  return (
    <div className="todo-list-container">
      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          All ({todos.length})
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => dispatch(setFilter('active'))}
        >
          Active ({activeTodosCount})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => dispatch(setFilter('completed'))}
        >
          Completed ({completedTodosCount})
        </button>
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="no-todos">
            {filter === 'all' ? 'No todos yet!' : 
             filter === 'active' ? 'No active todos!' : 
             'No completed todos!'}
          </p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>

      {completedTodosCount > 0 && (
        <button
          className="clear-completed"
          onClick={() => dispatch(clearCompleted())}
        >
          Clear Completed ({completedTodosCount})
        </button>
      )}
    </div>
  )
}

export default TodoList


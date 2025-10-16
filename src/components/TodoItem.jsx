import { useDispatch } from 'react-redux'
import { toggleTodo, deleteTodo } from '../store/todoSlice'

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch()

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id))
  }

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id))
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="todo-checkbox"
      />
      <span className="todo-text">{todo.text}</span>
      <button onClick={handleDelete} className="delete-button">
        ×
      </button>
    </div>
  )
}

export default TodoItem


import type { Todo } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import './TodoItem.css';

export function TodoItem({ todo }: { todo: Todo }) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);

  return (
    <li className={`todo-item ${todo.done ? 'is-done' : ''}`}>
      <button
        className="todo-item__check"
        onClick={() => toggleTodo(todo.id)}
        aria-label={todo.done ? '완료 취소' : '완료 처리'}
      >
        {todo.done && <span className="todo-item__check-mark">✓</span>}
      </button>
      <span className="todo-item__text">{todo.text}</span>
      <button
        className="todo-item__delete"
        onClick={() => deleteTodo(todo.id)}
        aria-label="삭제"
      >
        ×
      </button>
    </li>
  );
}

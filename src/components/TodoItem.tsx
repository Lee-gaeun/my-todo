import { STATUS_LABEL, type Todo } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { CheckIcon, XIcon } from './icons';
import './TodoItem.css';

export function TodoItem({ todo }: { todo: Todo }) {
  const cycleTodoStatus = useTodoStore((s) => s.cycleTodoStatus);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);

  return (
    <li className={`todo-item is-${todo.status}`}>
      <button
        className="todo-item__check"
        onClick={() => cycleTodoStatus(todo.id)}
        aria-label={`${STATUS_LABEL[todo.status]} (눌러서 상태 변경)`}
        title={STATUS_LABEL[todo.status]}
      >
        {todo.status === 'done' && <CheckIcon size={12} className="todo-item__check-mark" />}
        {todo.status === 'in-progress' && <span className="todo-item__check-dot" />}
      </button>
      <div className="todo-item__body">
        {todo.time && <span className="todo-item__time">{todo.time}</span>}
        <span className="todo-item__text">{todo.text}</span>
      </div>
      <span className="todo-item__status">{STATUS_LABEL[todo.status]}</span>
      <button
        className="todo-item__delete"
        onClick={() => deleteTodo(todo.id)}
        aria-label="삭제"
      >
        <XIcon size={13} />
      </button>
    </li>
  );
}

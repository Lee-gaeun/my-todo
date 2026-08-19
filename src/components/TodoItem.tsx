import { useDraggable } from '@dnd-kit/core';
import { STATUS_LABEL, type Todo } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { CheckIcon, GripIcon, XIcon } from './icons';
import './TodoItem.css';

export function TodoItem({ todo }: { todo: Todo }) {
  const cycleTodoStatus = useTodoStore((s) => s.cycleTodoStatus);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: todo.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 10,
      }
    : undefined;

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`todo-item is-${todo.status} ${isDragging ? 'is-dragging' : ''}`}
    >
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
      <button
        className="todo-item__grip"
        aria-label="드래그해서 오전/오후/종일로 옮기기"
        title="드래그해서 옮기기"
        {...attributes}
        {...listeners}
      >
        <GripIcon size={14} />
      </button>
    </li>
  );
}

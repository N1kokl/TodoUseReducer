import { useReducer, useState } from 'react';

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Action =
  | { type: 'ADD'; todo: Todo }
  | { type: 'REMOVE'; id: string }
  | { type: 'TOGGLE'; id: string };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.todo];

    case 'REMOVE':
      return state.filter(todo => todo.id !== action.id);

    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, done: !todo.done }
          : todo
      );

    default:
      return state;
  }
}

export default function useTodos() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim() === '') return;

    dispatch({
      type: 'ADD',
      todo: {
        id: Date.now().toString(),
        text: input.trim(),
        done: false,
      },
    });

    setInput('');
  };

  const removeTodo = (id: string) => {
    dispatch({ type: 'REMOVE', id });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE', id });
  };

  return {
    todos,
    input,
    setInput,
    addTodo,
    removeTodo,
    toggleTodo,
  };
}


import { useState, useRef, useEffect } from 'react';

import './App.css';

function App() {

 const [goals, setGoals] = useState(() => {
  const savedGoals = localStorage.getItem('goals');

  return savedGoals ? JSON.parse(savedGoals) : [];
});
// Сохранение целей в localStorage
useEffect(() => {
  localStorage.setItem('goals', JSON.stringify(goals));
}, [goals]);

  // Состояние для поля ввода названия цели
  const [inputValue, setInputValue] = useState('');
const [deadline, setDeadline] = useState('');
const [progress, setProgress] = useState(0);

// Состояния для редактирования цели
const [editingId, setEditingId] = useState(null);
const [editValue, setEditValue] = useState('');

// Защита от сохранения при отмене редактирования
const cancelBlur = useRef(false);

const [filter, setFilter] = useState('all');

// Функция добавления новой цели
const handleSubmit = (e) => {
  e.preventDefault();

  if (inputValue.trim() === '') return;

const newGoal = {
  id: Date.now(),
  title: inputValue.trim(),
  deadline: deadline,
  progress: Number(progress),
  completed: false
};

  setGoals([...goals, newGoal]);

  setInputValue('');
  setDeadline('');
setProgress(0);
};

// Переключение статуса цели
const toggleGoal = (id) => {
  setGoals(
    goals.map((goal) =>
      goal.id === id
        ? { ...goal, completed: !goal.completed }
        : goal
    )
  );
};

// Удаление цели
const deleteGoal = (id) => {
  setGoals(
    goals.filter((goal) => goal.id !== id)
  );
};

// Очистка всех целей
const clearAllGoals = () => {
  const confirmClear = window.confirm(
    'Вы действительно хотите удалить все цели?'
  );

  if (confirmClear) {
    setGoals([]);
  }
};

const filteredGoals = goals.filter((goal) => {
  if (filter === 'active') {
    return !goal.completed;
  }

  if (filter === 'completed') {
    return goal.completed;
  }

  return true;
});

// Количество выполненных целей
const completedCount = goals.filter(
  (goal) => goal.completed
).length;

// Количество оставшихся целей
const remainingCount = goals.length - completedCount;

// Начало редактирования
const startEditing = (goal) => {
  setEditingId(goal.id);
  setEditValue(goal.title);
};

// Сохранение изменений
const saveEdit = (id, value = editValue) => {
  if (value.trim() === '') return;

  setGoals(
    goals.map((goal) =>
      goal.id === id
        ? { ...goal, title: value.trim() }
        : goal
    )
  );

  setEditingId(null);
};

// Отмена редактирования
const cancelEdit = (goal) => {
  cancelBlur.current = true;
  setEditValue(goal.title);
  setEditingId(null);
};



return (
  <div className="App">
    <h1>Мои цели</h1>

    <form onSubmit={handleSubmit}>
  <input
    type="text"
    value={inputValue}
    onChange={(e) => setInputValue(e.target.value)}
    placeholder="Введите свою цель..."
  />

  <input
    type="date"
    value={deadline}
    onChange={(e) => setDeadline(e.target.value)}
  />

  <label>
    Прогресс (%):
    <input
      type="number"
      min="0"
      max="100"
      value={progress}
      onChange={(e) => setProgress(e.target.value)}
    />
  </label>

  <button type="submit">Добавить</button>
</form>

    <p>Всего целей: {goals.length}</p>

<p>Выполнено: {completedCount}</p>

<p>Осталось выполнить: {remainingCount}</p>

<h2>Мой список целей:</h2>

<div>
  <button onClick={() => setFilter('all')}>
    Все
  </button>

  <button onClick={() => setFilter('active')}>
    Активные
  </button>

  <button onClick={() => setFilter('completed')}>
    Выполненные
  </button>
  <button onClick={clearAllGoals}>
  Очистить всё
</button>
</div>


<ul>
  {filteredGoals.map((goal) => (
    <li key={goal.id}>

   
{editingId === goal.id ? (
  <input
    type="text"
    value={editValue}
    autoFocus
    onChange={(e) => setEditValue(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === 'Enter') {
        saveEdit(goal.id);
      }

      if (e.key === 'Escape') {
        cancelEdit(goal);
      }
    }}
    onBlur={() => {
      if (cancelBlur.current) {
        cancelBlur.current = false;
        return;
      }

      saveEdit(goal.id);
    }}
  />
) : (
  <span
    onClick={() => toggleGoal(goal.id)}
    onDoubleClick={() => startEditing(goal)}
    style={{
      textDecoration: goal.completed
        ? 'line-through'
        : 'none',
      cursor: 'pointer'
    }}
  >
    {goal.title}
  </span>
)}


      <p>Дедлайн: {goal.deadline || 'Не указан'}</p>

      <p>Прогресс: {goal.progress}%</p>

      <button
        onClick={() => deleteGoal(goal.id)}
      >
        Удалить
      </button>

    </li>
  ))}
</ul>

    
  </div>
);
}

export default App;

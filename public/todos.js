// Pure helpers, shared by the browser and the tests.
function addTodo(todos, text) {
  const t = text.trim();
  if (!t) return todos;
  return [...todos, { id: Date.now() + Math.random(), text: t, done: false }];
}

function toggleTodo(todos, id) {
  return todos.map(t => (t.id === id ? { ...t, done: !t.done } : t));
}

// "Clear completed" should keep the todos that are NOT done.
function clearCompleted(todos) {
  return todos.filter(t => t.done);
}

function remaining(todos) {
  return todos.filter(t => !t.done).length;
}

if (typeof module !== 'undefined') module.exports = { addTodo, toggleTodo, clearCompleted, remaining };

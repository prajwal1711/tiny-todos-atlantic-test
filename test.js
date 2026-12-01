const assert = require('assert');
const { addTodo, toggleTodo, clearCompleted, remaining } = require('./public/todos');

let todos = addTodo(addTodo([], 'milk'), 'eggs');
assert.strictEqual(todos.length, 2);
todos = toggleTodo(todos, todos[0].id);
assert.strictEqual(remaining(todos), 1);
console.log('ok');

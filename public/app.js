let todos = JSON.parse(localStorage.getItem('todos') || '[]');
const $ = s => document.querySelector(s);

function save() { localStorage.setItem('todos', JSON.stringify(todos)); render(); }

function render() {
  const list = $('#list');
  list.innerHTML = '';
  for (const t of todos) {
    const li = document.createElement('li');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = t.done;
    box.setAttribute('aria-label', 'Mark ' + t.text + ' done');
    box.addEventListener('change', () => { todos = toggleTodo(todos, t.id); save(); });
    const span = document.createElement('span');
    span.textContent = t.text;
    if (t.done) span.style.textDecoration = 'line-through';
    li.append(box, span);
    list.append(li);
  }
  $('#count').textContent = remaining(todos) + ' left';
}

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  todos = addTodo(todos, $('#new').value);
  $('#new').value = '';
  save();
});
$('#clear').addEventListener('click', () => { todos = clearCompleted(todos); save(); });
render();

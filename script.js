const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const renderEmptyState = () => {
  const emptyMessage = document.createElement('li');
  emptyMessage.className = 'empty-state';
  emptyMessage.textContent = 'No todos yet. Add one above!';
  todoList.appendChild(emptyMessage);
};

const createTodoItem = (text) => {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  const label = document.createElement('span');
  label.className = 'todo-label';
  label.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => {
    listItem.remove();
    if (todoList.children.length === 0) {
      renderEmptyState();
    }
  });

  label.addEventListener('click', () => {
    label.classList.toggle('completed');
  });

  listItem.append(label, deleteButton);
  return listItem;
};

const clearTodos = () => {
  todoList.innerHTML = '';
};

const addTodo = (text) => {
  if (!text.trim()) return;

  if (todoList.querySelector('.empty-state')) {
    clearTodos();
  }

  const todoItem = createTodoItem(text.trim());
  todoList.appendChild(todoItem);
};

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = '';
  todoInput.focus();
});

clearTodos();
renderEmptyState();

const todoForm = document.querySelector('form');
const todoInput = document.querySelector('#todo-input');
const todoListUl = document.querySelector('#todo-list');
const itemsLeft = document.querySelector('#itemsLeft');
const filters = document.querySelectorAll('.filters button');
const clearCompleted = document.querySelector('.clear');

let allTodos = getTodos();

todoForm.addEventListener('submit', function (e) {
  e.preventDefault();
  addTodo();
});

function addTodo() {
  const todoText = todoInput.value.trim();
  if (todoText.length > 0) {
    const todoObject = {
      text: todoText,
      completed: false,
    };
    allTodos.unshift(todoObject);
    updateTodoListUI();
    saveTodos();
    todoInput.value = '';
  }
}

function createTodoItem(todo, todoIndex) {
  const todoID = 'todo-' + todoIndex;
  const todoLi = document.createElement('li');
  todoLi.className = 'todo';
  if (todo.completed) {
    todoLi.classList.add('done');
  }
  const todoText = todo.text;
  todoLi.innerHTML = `
  <input type="checkbox" id="${todoID}" />
          <label for="${todoID}" class="custom-checkbox">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="9">
                <path
                  fill="none"
                  stroke="#FFF"
                  stroke-width="2"
                  d="M1 4.304L3.696 7l6-6"
                />
              </svg>
          </label>
          <label for="${todoID}" class="todo-text"> ${todoText} </label>
          <button class="delete-button" aria-label="Delete ${todoText} todo">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                <path
                  fill="#494C6B"
                  fill-rule="evenodd"
                  d="M16.97 0l.708.707L9.546 8.84l8.132 8.132-.707.707-8.132-8.132-8.132 8.132L0 16.97l8.132-8.132L0 .707.707 0 8.84 8.132 16.971 0z"
                />
              </svg>
          </button>
  `;
  const deleteBtn = todoLi.querySelector('.delete-button');
  deleteBtn.addEventListener('click', function () {
    deleteTodoItem(todoIndex);
  });
  const checkbox = todoLi.querySelector('input');
  checkbox.addEventListener('change', function () {
    allTodos[todoIndex].completed = checkbox.checked;
    if (checkbox.checked) {
      todoLi.classList.add('done');
    } else {
      todoLi.classList.remove('done');
    }
    saveTodos();
    updateActiveCount();
  });
  checkbox.checked = todo.completed;
  return todoLi;
}

function updateTodoListUI() {
  todoListUl.innerHTML = '';
  allTodos.map((todo, todoIndex) => {
    const todoItem = createTodoItem(todo, todoIndex);
    todoListUl.append(todoItem);
    updateActiveCount();
  });
}

function saveTodos() {
  const todosJson = JSON.stringify(allTodos);
  localStorage.setItem('todos', todosJson);
}

function deleteTodoItem(todoIndex) {
  allTodos = allTodos.filter((_, i) => i !== todoIndex);
  saveTodos();
  updateTodoListUI();
}

function getTodos() {
  const todos = localStorage.getItem('todos') || '[]';
  return JSON.parse(todos);
}

function updateActiveCount() {
  let count = allTodos.reduce((count, todoObj) => {
    if (todoObj.completed) count++;
    return count;
  }, 0);
  itemsLeft.innerText = allTodos.length - count;
}

function filterTodos(e) {
  filters.forEach((btn) => btn.classList.remove('selected'));
  const todos = Array.from(document.querySelectorAll('#todo-list .todo'));
  const filterBtn = e.target;

  if (filterBtn.classList.contains('all')) {
    filterBtn.classList.add('selected');
    todos.forEach((todo) => (todo.style.display = 'flex'));
  } else if (filterBtn.classList.contains('active')) {
    filterBtn.classList.add('selected');
    todos.forEach((todo) => {
      if (todo.classList.contains('done')) {
        todo.style.display = 'none';
      } else {
        todo.style.display = 'flex';
      }
    });
  } else if (filterBtn.classList.contains('completed')) {
    filterBtn.classList.add('selected');
    todos.forEach((todo) => {
      if (!todo.classList.contains('done')) {
        todo.style.display = 'none';
      } else {
        todo.style.display = 'flex';
      }
    });
  }
}

function clearCompletedTodos() {
  filters.forEach((btn) => {
    btn.classList.remove('selected');
    if (btn.classList.contains('all')) {
      btn.classList.add('selected');
    }
  });

  const todos = Array.from(document.querySelectorAll('#todo-list .todo'));

  todos.forEach((todo, todoIndex) => {
    if (todo.classList.contains('done')) {
      allTodos = allTodos.filter((_, i) => i !== todoIndex);
      saveTodos();
      updateTodoListUI();
    }
  });
}

filters.forEach((button) => button.addEventListener('click', filterTodos));
clearCompleted.addEventListener('click', clearCompletedTodos);

updateTodoListUI();

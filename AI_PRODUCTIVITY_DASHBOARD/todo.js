const todoInput = document.getElementById('todo-input');
const todoBtn = document.getElementById('todo-btn');
const todoList = document.getElementById('todo-list');

function readTodos(){
  try{ return JSON.parse(localStorage.getItem('ap_todos')||'[]'); }catch(e){return []}
}
function saveTodosToStorage(){
  const items = [...todoList.querySelectorAll('li')].map(li=>li.dataset.text);
  localStorage.setItem('ap_todos', JSON.stringify(items));
}

function renderTodos(){
  todoList.innerHTML = '';
  const todos = readTodos();
  todos.forEach(txt=>{
    const li = document.createElement('li');
    li.textContent = txt; li.dataset.text = txt;
    li.addEventListener('click', ()=>{ if(confirm('Remove task?')){ li.remove(); saveTodosToStorage(); }});
    todoList.appendChild(li);
  });
}

todoBtn.onclick = () => {
  if(!todoInput.value.trim()) return;
  const li = document.createElement('li');
  li.textContent = todoInput.value; li.dataset.text = todoInput.value; li.draggable = true;
  li.addEventListener('click', ()=>{ if(confirm('Remove task?')){ li.remove(); saveTodosToStorage(); }});
  todoList.appendChild(li);
  todoInput.value = '';
  saveTodosToStorage();
};

renderTodos();
// enable dragging with helper
// drag.js attaches drag handlers; ensure it's loaded before using draggable behavior

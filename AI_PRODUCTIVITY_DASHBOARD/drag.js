// minimal drag & drop for lists with class .draggable-list
function makeDraggable(list){
  let dragEl = null;
  list.addEventListener('dragstart', e=> { dragEl = e.target; e.dataTransfer.effectAllowed = 'move'; });
  list.addEventListener('dragover', e=> { e.preventDefault(); const after = getDragAfterElement(list, e.clientY); if(after==null) list.appendChild(dragEl); else list.insertBefore(dragEl, after); });
  list.addEventListener('dragend', ()=> { dragEl = null; saveTodosToStorage(); });

  function getDragAfterElement(container, y){
    const draggableElements = [...container.querySelectorAll('li:not(.dragging)')];
    return draggableElements.reduce((closest, child)=>{
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height/2;
      if(offset < 0 && offset > closest.offset){ return {offset, element: child}; } else return closest;
    }, {offset: Number.NEGATIVE_INFINITY}).element;
  }
}

// attach to existing list(s)
document.querySelectorAll('.draggable-list').forEach(list=>{
  list.addEventListener('mousedown', e=>{
    if(e.target.tagName === 'LI') e.target.draggable = true;
  });
  makeDraggable(list);
});

// sidebar interactions: switch active section
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    // show target widget if present
    const target = btn.dataset.target;
    document.querySelectorAll('.widget').forEach(w=>{
      w.style.display = (w.id === target || target === 'dashboard') ? '' : 'none';
    });
  });
});

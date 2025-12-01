const themeToggle = document.getElementById('themeToggle');
function setTheme(dark){
  if(dark) document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  localStorage.setItem('ap_theme', dark?'dark':'light');
}
themeToggle.addEventListener('click', ()=> setTheme(!document.documentElement.classList.contains('dark')));
setTheme(localStorage.getItem('ap_theme') === 'dark');

const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const doLogin = document.getElementById('doLogin');

loginBtn.addEventListener('click', ()=> loginModal.classList.remove('hidden'));
closeLogin.addEventListener('click', ()=> loginModal.classList.add('hidden'));

doLogin.addEventListener('click', ()=>{
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('password').value;
  if(!email || !pw) return alert('Enter email and password (demo)');
  localStorage.setItem('ap_user', JSON.stringify({email}));
  alert('Signed in (demo). UI personalization could be added.');
  loginModal.classList.add('hidden');
});

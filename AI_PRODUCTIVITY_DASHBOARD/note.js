const notesArea = document.getElementById('notes-area');
notesArea.value = localStorage.getItem('ap_notes') || '';
notesArea.addEventListener('input', () => {
  localStorage.setItem('ap_notes', notesArea.value);
});

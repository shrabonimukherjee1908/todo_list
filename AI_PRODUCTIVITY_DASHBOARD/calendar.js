const calendarGrid = document.getElementById('calendarGrid');
const monthLabel = document.getElementById('monthLabel');
let viewDate = new Date(); viewDate.setDate(1);

function renderCalendar(){
  calendarGrid.innerHTML = '';
  const year = viewDate.getFullYear(), month = viewDate.getMonth();
  monthLabel.textContent = viewDate.toLocaleString([], {month:'long', year:'numeric'});
  const firstDay = new Date(year,month,1).getDay();
  const days = new Date(year,month+1,0).getDate();

  for(let i=0;i<firstDay;i++){
    const el = document.createElement('div'); el.className='day'; calendarGrid.appendChild(el);
  }
  for(let d=1; d<=days; d++){
    const key = `${year}-${month+1}-${d}`;
    const el = document.createElement('div'); el.className='day glass';
    const events = JSON.parse(localStorage.getItem('ap_events')||'{}')[key] || [];
    el.innerHTML = `<div style="font-weight:700">${d}</div><div style="font-size:12px;color:var(--muted)">${events.slice(0,2).map(e=>e.title).join('<br>')}</div><div style="margin-top:6px"><button data-day="${d}">+ Event</button></div>`;
    el.querySelector('button').addEventListener('click', ()=>{
      const title = prompt('Event title'); if(!title) return;
      const all = JSON.parse(localStorage.getItem('ap_events')||'{}');
      all[key] = all[key]||[]; all[key].push({title,ts:Date.now()});
      localStorage.setItem('ap_events', JSON.stringify(all)); renderCalendar();
    });
    calendarGrid.appendChild(el);
  }
}

document.getElementById('prevMonth').addEventListener('click', ()=>{ viewDate.setMonth(viewDate.getMonth()-1); renderCalendar(); });
document.getElementById('nextMonth').addEventListener('click', ()=>{ viewDate.setMonth(viewDate.getMonth()+1); renderCalendar(); });
renderCalendar();

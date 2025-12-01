const aiBtn = document.getElementById('ai-btn');
const aiProxyBtn = document.getElementById('ai-proxy-btn');
const aiInput = document.getElementById('ai-input');
const aiOutput = document.getElementById('ai-output');

aiBtn.addEventListener('click', ()=> {
  const q = aiInput.value.trim(); if(!q) return;
  // quick mock reply for instant UX
  aiOutput.innerHTML = `<strong>🤖</strong> Mock: ${escapeHtml(q)} — (This is a mock reply. Use proxy for real AI)`;
});

// PROXY mode: call your serverless endpoint that holds the API key
aiProxyBtn.addEventListener('click', async ()=>{
  const q = aiInput.value.trim(); if(!q) return;
  aiOutput.innerHTML = '⏳ contacting AI...';
  try{
    // Replace '/api/openai' with your server/proxy endpoint
    const resp = await fetch('/api/openai', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({prompt:q})
    });
    if(!resp.ok) throw new Error('AI proxy error');
    const data = await resp.json();
    aiOutput.innerHTML = `<strong>🤖</strong> ${escapeHtml(data.text||JSON.stringify(data))}`;
  }catch(err){
    aiOutput.innerHTML = `<span class="muted">AI request failed — check proxy.</span>`;
    console.error(err);
  }
});

function escapeHtml(s){ return (s+'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }

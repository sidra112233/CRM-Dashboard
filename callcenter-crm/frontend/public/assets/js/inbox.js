(async function(){
  const chatBox = document.getElementById('chatBox');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const simulateBtn = document.getElementById('simulateBtn');
  const socket = io();

  function addMsg(m){
    const div = document.createElement('div');
    div.className = 'chat-msg ' + (m.direction === 'OUT' ? 'chat-out' : 'chat-in');
    div.textContent = `${m.channel}: ${m.body}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  const msgs = await api.get('/inbox');
  msgs.forEach(addMsg);

  socket.on('message:new', addMsg);

  sendBtn.addEventListener('click', async ()=>{
    if(!input.value.trim()) return;
    const res = await api.post('/inbox/webchat', { body: input.value, customer_id: null, ticket_id: null });
    input.value='';
  });

  simulateBtn.addEventListener('click', async ()=>{
    await api.post('/inbox/demo-inbound', { body: 'Hi, I need help with my order!', customer_id: null });
  });
})();

(async function(){
  const [tickets, customers, calls] = await Promise.all([
    api.get('/tickets'),
    api.get('/customers'),
    api.get('/calls'),
  ]);
  document.getElementById('statTickets').textContent = Array.isArray(tickets)? tickets.length : 0;
  document.getElementById('statCustomers').textContent = Array.isArray(customers)? customers.length : 0;
  document.getElementById('statCalls').textContent = Array.isArray(calls)? calls.length : 0;

  // Simple online agents count via presence updates (demo)
  const socket = io();
  let online = 1;
  socket.emit('presence', { online });
  socket.on('presence:update', (p)=>{
    document.getElementById('statAgents').textContent = p.online || 1;
  });
})();

(async function(){
  const tbody = document.querySelector('#callsTable tbody');
  async function reload(){
    const data = await api.get('/calls');
    tbody.innerHTML = (data||[]).map(c => `
      <tr>
        <td>${c.id}</td>
        <td>${c.direction}</td>
        <td>${c.from_number||''}</td>
        <td>${c.to_number||''}</td>
        <td>${c.disposition||''}</td>
        <td>${c.duration_sec||0}s</td>
        <td>${c.User ? c.User.name : ''}</td>
      </tr>`).join('');
  }
  reload();

  const modal = new bootstrap.Modal('#callModal');
  document.getElementById('saveCallBtn').addEventListener('click', async ()=>{
    const body = {
      direction: document.getElementById('direction').value,
      from_number: document.getElementById('fromNum').value,
      to_number: document.getElementById('toNum').value,
      disposition: document.getElementById('disposition').value,
      duration_sec: Number(document.getElementById('duration').value||0),
      notes: document.getElementById('callNotes').value,
      customer_id: document.getElementById('callCustomerId').value? Number(document.getElementById('callCustomerId').value) : null
    };
    await api.post('/calls', body); modal.hide(); reload();
  });
})();

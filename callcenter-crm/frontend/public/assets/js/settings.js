(async function(){
  const tbody = document.querySelector('#teamsTable tbody');
  async function reload(){
    const data = await api.get('/settings/teams');
    tbody.innerHTML = (data||[]).map(t => `<tr><td>${t.id}</td><td>${t.name}</td></tr>`).join('');
  }
  reload();
  const modal = new bootstrap.Modal('#teamModal');
  document.getElementById('saveTeamBtn').addEventListener('click', async ()=>{
    const name = document.getElementById('teamName').value;
    await api.post('/settings/teams', { name });
    modal.hide(); reload();
  });
})();

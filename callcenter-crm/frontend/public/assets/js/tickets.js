(async function(){
  const tbody = document.querySelector('#ticketsTable tbody');
  async function reload(){
    const data = await api.get('/tickets');
    tbody.innerHTML = (data||[]).map(t => `
      <tr>
        <td>${t.id}</td>
        <td>${t.subject}</td>
        <td><span class="badge-status ${t.status==='OPEN'?'badge-open':t.status==='PENDING'?'badge-pending':t.status==='RESOLVED'?'badge-resolved':'badge-closed'}">${t.status}</span></td>
        <td>${t.priority}</td>
        <td>${t.Customer ? t.Customer.name : ''}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" data-edit="${t.id}">Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-del="${t.id}">Delete</button>
        </td>
      </tr>`).join('');
  }
  reload();

  const modal = new bootstrap.Modal('#ticketModal');
  document.getElementById('saveTicketBtn').addEventListener('click', async ()=>{
    const id = document.getElementById('ticketId').value;
    const body = {
      subject: document.getElementById('ticketSubject').value,
      customer_id: Number(document.getElementById('ticketCustomerId').value),
      priority: document.getElementById('ticketPriority').value
    };
    if(id){ await api.put('/tickets/'+id, body); } else { await api.post('/tickets', body); }
    modal.hide(); reload();
  });

  tbody.addEventListener('click', async (e)=>{
    const idEdit = e.target.getAttribute('data-edit');
    const idDel = e.target.getAttribute('data-del');
    if(idEdit){
      const row = e.target.closest('tr').children;
      document.getElementById('ticketId').value = idEdit;
      document.getElementById('ticketSubject').value = row[1].textContent;
      document.getElementById('ticketCustomerId').value = 0; // set manually
      document.getElementById('ticketPriority').value = row[3].textContent;
      modal.show();
    }
    if(idDel){
      if(confirm('Delete ticket '+idDel+'?')){ await api.del('/tickets/'+idDel); reload(); }
    }
  });
})();

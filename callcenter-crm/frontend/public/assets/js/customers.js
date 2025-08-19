(async function(){
  const tableBody = document.querySelector('#customersTable tbody');
  async function reload(){
    const data = await api.get('/customers');
    tableBody.innerHTML = (data||[]).map(c => `
      <tr>
        <td>${c.id}</td><td>${c.name}</td><td>${c.phone||''}</td><td>${c.email||''}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" data-edit="${c.id}">Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-del="${c.id}">Delete</button>
        </td>
      </tr>`).join('');
  }
  reload();

  const modal = new bootstrap.Modal('#customerModal');
  document.getElementById('saveCustomerBtn').addEventListener('click', async ()=>{
    const id = document.getElementById('custId').value;
    const body = {
      name: document.getElementById('custName').value,
      phone: document.getElementById('custPhone').value,
      email: document.getElementById('custEmail').value
    };
    if(id){ await api.put('/customers/'+id, body); } else { await api.post('/customers', body); }
    modal.hide(); reload();
  });

  tableBody.addEventListener('click', async (e)=>{
    const idEdit = e.target.getAttribute('data-edit');
    const idDel = e.target.getAttribute('data-del');
    if(idEdit){
      const row = e.target.closest('tr').children;
      document.getElementById('custId').value = idEdit;
      document.getElementById('custName').value = row[1].textContent;
      document.getElementById('custPhone').value = row[2].textContent;
      document.getElementById('custEmail').value = row[3].textContent;
      modal.show();
    }
    if(idDel){
      if(confirm('Delete customer '+idDel+'?')){ await api.del('/customers/'+idDel); reload(); }
    }
  });
})();

const apiBase = window.location.origin + '/api';
const token = () => localStorage.getItem('token');

const api = {
  async request(path, { method='GET', body, headers={} } = {}){
    const res = await fetch(apiBase + path, {
      method,
      headers: { 'Content-Type':'application/json', ...(token()?{Authorization:'Bearer '+token()}:{}) , ...headers },
      body: body? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    try{ return JSON.parse(text); }catch{ return text; }
  },
  get: (p)=>api.request(p),
  post: (p,b)=>api.request(p,{method:'POST',body:b}),
  put: (p,b)=>api.request(p,{method:'PUT',body:b}),
  del: (p)=>api.request(p,{method:'DELETE'})
};
window.api = api;
async function loginUser(email, password) {
  const res = await api.post('/auth/login', { email, password });
  if (res.token) {
    localStorage.setItem('token', res.token);
    alert('Login successful!');
    window.location.href = './dashboard.html';
  } else {
    alert(res.message || 'Login failed');
  }
}

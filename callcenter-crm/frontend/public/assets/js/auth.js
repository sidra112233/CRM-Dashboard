(function(){
  const userStr = localStorage.getItem('user');
  const currentUserEl = document.getElementById('currentUser');
  const logoutBtn = document.getElementById('logoutBtn');
  if(currentUserEl && userStr){
    const user = JSON.parse(userStr);
    currentUserEl.textContent = user.name + ' (' + user.role + ')';
  }
  if(logoutBtn){
    logoutBtn.addEventListener('click', ()=>{
      localStorage.removeItem('token'); localStorage.removeItem('user'); 
      window.location.href = './index.html';
    });
  }
  // Block pages if not logged in
  const isLogin = location.pathname.endsWith('/index.html') || location.pathname.endsWith('/');
  if(!isLogin && !localStorage.getItem('token')){
    location.href = './index.html';
  }
})();

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  console.log("Login form submitted"); // 👈 add this line
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await api.post('/auth/login', { email, password });
  console.log("API Response:", res); // 👈 log response
  try {
    const res = await api.post('/auth/login', { email, password }); // fixed path
    if (res?.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      window.location.href = './dashboard.html';
    } else {
      console.error('Login error:', res);
      alert(res.message || 'Login failed');
    }
  } catch (err) {
    console.error('Request failed:', err);
    alert('Something went wrong. Check console for details.');
  }
});
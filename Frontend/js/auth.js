
async function login(email, password) {
  const data = await apiRequest("/auth/login", "POST", { email, password });

  if (data.access_token) {
    localStorage.setItem(CONFIG.TOKEN_KEY, data.access_token);
    window.location.href = "dashboard.html";
  } else {
    alert("Login failed");
  }
}

async function register(name, email, password) {
  await apiRequest("/auth/register", "POST", { name, email, password });
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem(CONFIG.TOKEN_KEY);
  window.location.href = "index.html";
}

function isAuthenticated() {
  return !!localStorage.getItem(CONFIG.TOKEN_KEY);
}
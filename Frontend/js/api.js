
async function apiRequest(endpoint, method = "GET", body = null) {
  const token = localStorage.getItem(CONFIG.TOKEN_KEY);

  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(CONFIG.BASE_URL + endpoint, options);
  return res.json();
}
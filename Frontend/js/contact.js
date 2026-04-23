
async function submitContactForm(e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = document.getElementById("contactMessage").value;

  await apiRequest("/contact", "POST", { name, email, message });

  alert("Message sent!");
}
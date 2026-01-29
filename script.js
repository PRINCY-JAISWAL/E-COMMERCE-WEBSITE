const API = "http://localhost:5000";

fetch(API + "/products")
.then(res => res.json())
.then(data => {
  const div = document.getElementById("products");
  if (!div) return;
  data.forEach(p => {
    div.innerHTML += `<p>${p.name} - ₹${p.price}</p>`;
  });
});

function signup() {
  fetch(API + "/signup", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  }).then(r=>r.json()).then(alert);
}

function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  }).then(r=>r.json()).then(alert);
}

function checkout() {
  fetch(API + "/checkout", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      items: ["Laptop"],
      total: 50000
    })
  }).then(r=>r.json()).then(alert);
}
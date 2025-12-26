// script.js — Mutual Funds Platform (Frontend Only)

// Wait until the page content loads
document.addEventListener("DOMContentLoaded", function () {
  // Register button functionality
  const registerBtn = document.querySelector(".btn-secondary");
  if (registerBtn) {
    registerBtn.addEventListener("click", function () {
      const name = document.querySelector('input[placeholder="Full Name"]').value;
      const email = document.querySelector('input[placeholder="Email"]').value;
      const password = document.querySelectorAll('input[placeholder="Password"]')[1].value;

      if (name === "" || email === "" || password === "") {
        alert("Please fill in all fields!");
        return;
      }

      // Save user data to localStorage (simple demo)
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);

      alert("Registration successful! Redirecting to Dashboard...");
      window.location.href = "dashboard.html";
    });
  }

  // Login button functionality
  const loginBtn = document.querySelector(".btn-primary");
  if (loginBtn && document.querySelector('h2').textContent.includes("Login")) {
    loginBtn.addEventListener("click", function () {
      const email = document.querySelector('input[placeholder="Email"]').value;
      const password = document.querySelector('input[placeholder="Password"]').value;

      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        alert("Login successful! Redirecting to Dashboard...");
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid email or password! Please register first or try again.");
      }
    });
  }

  // Dashboard greeting
  const dashboardGreeting = document.querySelector(".dashboard-cards");
  if (dashboardGreeting) {
    const userName = localStorage.getItem("userName");
    if (userName) {
      const greeting = document.createElement("h2");
     greeting.textContent = `Welcome, ${userName}! 👋`;

      greeting.style.textAlign = "center";
      greeting.style.color = "#0d47a1";
      greeting.style.marginTop = "20px";
      document.body.insertBefore(greeting, dashboardGreeting);
    }
  }
});

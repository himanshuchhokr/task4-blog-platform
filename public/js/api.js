// Base API helper for making authenticated requests
const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

function setToken(token) {
  localStorage.setItem('token', token);
}

function clearToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

function setUser(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

function isLoggedIn() {
  return !!getToken();
}

async function apiRequest(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

function logout() {
  clearToken();
  window.location.href = '/index.html';
}

function renderNavbar() {
  const navLinks = document.getElementById('nav-links');
  if (!navLinks) return;

  if (isLoggedIn()) {
    const user = getUser();
    navLinks.innerHTML = `
      <a href="/index.html">Home</a>
      <a href="/dashboard.html">New Post</a>
      <span style="color:#64748b;font-size:0.9rem;">Hi, ${user?.name || 'User'}</span>
      <button onclick="logout()">Logout</button>
    `;
  } else {
    navLinks.innerHTML = `
      <a href="/index.html">Home</a>
      <a href="/login.html">Login</a>
      <a href="/register.html">Register</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', renderNavbar);

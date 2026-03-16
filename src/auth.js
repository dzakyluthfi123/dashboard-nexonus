const AUTH_STORAGE_KEY = "nexonus_users";
const SESSION_STORAGE_KEY = "nexonus_current_user";

function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY)) || [];
}

function saveUsers(users) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY));
}

function setCurrentUser(user) {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  window.location.href = "login.html";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function signupUser({ name, email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email.toLowerCase() === normalizedEmail
  );

  if (existingUser) {
    return { success: false, message: "Email sudah terdaftar." };
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password: password
  };

  users.push(newUser);
  saveUsers(users);

  return { success: true, user: newUser };
}

function loginUser({ email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!user) {
    return { success: false, message: "Email atau password salah." };
  }

  setCurrentUser({
    id: user.id,
    name: user.name,
    email: user.email
  });

  return { success: true, user };
}

function requireAuth() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "login.html";
  }
}

function redirectIfLoggedIn() {
  const currentUser = getCurrentUser();
  if (currentUser) {
    window.location.href = "index.html";
  }
}

function fillLoggedInUser(targetNameId, targetEmailId) {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  if (targetNameId) {
    const nameEl = document.getElementById(targetNameId);
    if (nameEl) nameEl.textContent = currentUser.name;
  }

  if (targetEmailId) {
    const emailEl = document.getElementById(targetEmailId);
    if (emailEl) emailEl.textContent = currentUser.email;
  }
}
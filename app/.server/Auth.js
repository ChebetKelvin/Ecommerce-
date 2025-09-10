// .server/auth.server.js
let users = []; // Mock database, replace with real DB in production

export async function loginUser({ email, password }) {
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error("Invalid credentials");
  return { id: user.id, name: user.name, email: user.email };
}

export async function signupUser({ name, email, password }) {
  if (users.some((u) => u.email === email)) {
    throw new Error("Email already exists");
  }
  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  return { id: newUser.id, name: newUser.name, email: newUser.email };
}

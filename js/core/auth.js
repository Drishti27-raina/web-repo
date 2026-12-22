import { createStore } from "./storage.js";
import { STORAGE_KEYS } from "../data/config.js";

const users = createStore(STORAGE_KEYS.users, []);
const session = createStore(STORAGE_KEYS.session, null);

const normalizeEmail = (email) => email.trim().toLowerCase();

const hashPassword = async (password) => {
  const bytes = new TextEncoder().encode(`shopease:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

const findByEmail = (email) => users.get().find((user) => user.email === normalizeEmail(email));

const publicUser = ({ passwordHash, ...user }) => user;

export const auth = {
  subscribe: session.subscribe,

  user() {
    const user = users.get().find(({ id }) => id === session.get());
    return user ? publicUser(user) : null;
  },

  async signUp({ name, email, password }) {
    if (findByEmail(email)) throw new Error("An account with this email already exists.");
    const user = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizeEmail(email),
      phone: "",
      address: null,
      passwordHash: await hashPassword(password),
      createdAt: Date.now()
    };
    users.set([...users.get(), user]);
    session.set(user.id);
    return publicUser(user);
  },

  async signIn({ email, password }) {
    const user = findByEmail(email);
    if (!user || user.passwordHash !== (await hashPassword(password))) throw new Error("Incorrect email or password.");
    session.set(user.id);
    return publicUser(user);
  },

  async ensureUser(details) {
    return findByEmail(details.email) ? auth.signIn(details) : auth.signUp(details);
  },

  signOut: () => session.set(null),

  update(patch) {
    const id = session.get();
    users.set(users.get().map((user) => (user.id === id ? { ...user, ...patch } : user)));
    session.set(id);
  }
};

export const loginUrl = (redirect = location.pathname.split("/").pop() + location.search) =>
  `login.html?redirect=${encodeURIComponent(redirect)}`;

export const requireUser = () => {
  const user = auth.user();
  if (!user) location.replace(loginUrl());
  return user;
};

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

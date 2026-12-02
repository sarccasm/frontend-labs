import { useState } from "react";
import PropTypes from "prop-types";
import { AuthContext } from "./AuthContext";

const demoUser = { id: "student", username: "student", name: "Student" };
const demoPassword = "traffic";
const persist = import.meta.env.VITE_PERSIST_DEMO_AUTH === "true";
const storageKey = "traffic-lights:demo-user";

function restoreUser() {
  if (!persist) return null;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return stored?.id === demoUser.id && stored?.username === demoUser.username
      ? demoUser
      : null;
  } catch {
    return null;
  }
}

function updateStorage(user) {
  if (!persist) return;
  try {
    if (user) localStorage.setItem(storageKey, JSON.stringify(user));
    else localStorage.removeItem(storageKey);
  } catch {
    // The demo can still use in-memory state if the browser blocks storage.
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(restoreUser);

  function login({ username, password }) {
    if (username !== demoUser.username || password !== demoPassword) return false;
    setUser(demoUser);
    updateStorage(demoUser);
    return true;
  }

  function logout() {
    setUser(null);
    updateStorage(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = { children: PropTypes.node.isRequired };

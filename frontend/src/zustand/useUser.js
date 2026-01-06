// src/zustand/useUser.js
import { create } from "zustand";

const useUser = create((set) => ({
  // Current logged-in user
  authUser: JSON.parse(localStorage.getItem("chat-user")) || null,

  // Set the authenticated user
  setAuthUser: (user) => {
    if (user) {
      localStorage.setItem("chat-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("chat-user");
    }
    set({ authUser: user });
  },

  // Optional: clear user (logout)
  clearAuthUser: () => {
    localStorage.removeItem("chat-user");
    set({ authUser: null });
  },
}));

export default useUser;

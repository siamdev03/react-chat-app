import { useState } from "react";
import toast from "react-hot-toast";
import useUser from "../zustand/useUser.js";

const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useUser();

  const login = async ({ username, password }) => {
    if (!username || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      // Save user in Zustand store & localStorage
      setAuthUser(data);
      toast.success("Login successful");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, login };
};

export default useLogin;

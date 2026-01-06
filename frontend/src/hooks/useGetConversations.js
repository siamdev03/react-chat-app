import { useState, useEffect } from "react";
import useConversation from "../zustand/useConversation.js";
import useUser from "../zustand/useUser.js";

const useGetConversations = () => {
  const { authUser } = useUser();
  const { setConversations, conversations } = useConversation();
  const [loading, setLoading] = useState(false);

  const fetchConversations = async () => {
    if (!authUser) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/users/conversations", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authUser.token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch conversations");

      setConversations(data);
    } catch (err) {
      console.error("Error fetching conversations:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [authUser]);

  return { conversations, loading, fetchConversations };
};

export default useGetConversations;

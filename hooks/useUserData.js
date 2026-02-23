import { useState, useEffect } from "react";
import { mockUsers } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export const useUserData = () => {
  const { user: authUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      let userData = null;
      try {
        if (authUser?.token) {
          const res = await fetch("http://localhost:3000/api/user"); // provjeri port
          if (!res.ok) throw new Error("API error");
          const json = await res.json();
          console.log("API returned:", json);
          userData = { ...json, weeklyGoal: json.weeklyGoal ?? 4 };
        }
        if (!userData) {
          const fallback =
            mockUsers.find((u) => u.username === authUser?.username) ||
            mockUsers[0];
          console.log("Using fallback mock user:", fallback);
          userData = { ...fallback, weeklyGoal: fallback.weeklyGoal ?? 4 };
        }
      } catch (error) {
        console.warn("Error fetching user, using mock:", error);
        const fallback =
          mockUsers.find((u) => u.username === authUser?.username) ||
          mockUsers[0];
        userData = { ...fallback, weeklyGoal: fallback.weeklyGoal ?? 4 };
      }
      setData(userData);
      setLoading(false);
    };
    fetchData();
  }, [authUser]);

  return { data, loading };
};

import { useState, useEffect } from "react";
import { dashboardApi } from "../services/api";

export function useDashboardStats(range = 7) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { data } = await dashboardApi.estadisticas({ range });
      console.log("Estadísticas cargadas:", data);
      setStats(data);
    } catch (err) {
      console.error("Error cargando estadísticas:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [range]);

  return { stats, loading };
}

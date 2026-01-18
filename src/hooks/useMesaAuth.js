import { useEffect, useState, useRef } from "react";
import useSWR from "swr";
import clienteAxios from "../config/axios";

export const useMesaAuth = (slug) => {
  const [token, setToken] = useState(localStorage.getItem("mesa_token"));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [ready, setReady] = useState(false);
  const refreshLock = useRef(false); // 🚫 Evita loops

  const fetcher = async (url) => {
    const { data } = await clienteAxios.get(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  };

  // ✅ Validar mesa activa solo cuando hay token y está lista
  const { data: mesa, error, isLoading, mutate } = useSWR(
    ready && token ? "/api/mesa/activa" : null,
    fetcher,
    {
      refreshInterval: 60000, // valida cada 1 minuto
      shouldRetryOnError: false, // 🔒 evita reintentos infinitos
    }
  );

  // 🔹 Crear o renovar token por slug
const generarToken = async () => {
  if (!slug) {
    console.warn("⚠️ No se recibió slug, no se puede generar token");
    return;
  }
  if (refreshLock.current) return;

  try {
    refreshLock.current = true;
    console.log("🟢 Generando token para mesa:", slug);

    const response = await clienteAxios.get(`/api/mesa/${slug}`);
    const mesaData = response.data;
    console.log("✅ Datos de la mesa recibidos:", mesaData.mesa);

    console.log("✅ Token recibido:", mesaData.token);
    if (!mesaData.token) throw new Error("No se recibió token del backend");

    localStorage.setItem("mesa_token", mesaData.token);
    localStorage.setItem("mesa_slug", slug);
    setToken(mesaData.token);
    setReady(true);
    mutate();
  } catch (err) {
    console.error("❌ Error generando token:", err.response?.data || err.message);
  } finally {
    setTimeout(() => (refreshLock.current = false), 2000);
  }
};


  // 🔹 Inicialización: si no hay token, créalo
 useEffect(() => {
  const storedSlug = localStorage.getItem("mesa_slug");
  if (!token || storedSlug !== slug) {
    generarToken();
  } else {
    setReady(true);
  }
}, [slug]);
  // 🔹 Si el token falla (solo una vez)
  useEffect(() => {
    if (error && !isRefreshing && !refreshLock.current) {
      setIsRefreshing(true);
      console.warn("⚠️ Token inválido o expirado, regenerando...");
      localStorage.removeItem("mesa_token");
      localStorage.removeItem("mesa_slug");
      setToken(null);

      setTimeout(() => {
        generarToken();
        setIsRefreshing(false);
      }, 1500); // pequeña pausa para evitar spam
    }
  }, [error]);

  // 🔹 Cerrar sesión manual
  const cerrarMesa = () => {
    localStorage.removeItem("mesa_token");
    localStorage.removeItem("mesa_slug");
    setToken(null);
    mutate(null, false);
    window.location.reload();
  };

  return {
    mesa,
    token,
    isLoading,
    autorizado: !!mesa && !error,
    cerrarMesa,
  };
};

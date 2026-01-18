



import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useSWR from "swr";
import clienteAxios from "../config/axios";
import { showToast } from "../helpers/showToast";
import { registroUsuario } from "../services/api";


export const useAuth = ({ middleware = null, url = "/" } = {}) => {
  const token = localStorage.getItem("AUTH_TOKEN");
  const navigate = useNavigate();


  // ===================================
  // 🔍 Obtener usuario autenticado
  // ===================================
  const { data: user, error, isLoading, mutate } = useSWR(
    token ? "/api/user" : null,
    () =>
      clienteAxios
        .get("/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => res.data)
        .catch((err) => {
          throw Error(err?.response?.data?.message || "Error al obtener usuario");
        }),
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    }
  );

  // ===================================
  // 🔐 Login
  // ===================================
  const login = async (datos, setErrores) => {
    try {
      const { data } = await clienteAxios.post("/api/login", datos);
      localStorage.setItem("AUTH_TOKEN", data.token);
      setErrores([]);

      await mutate(); // actualizar usuario
    navigate("/admin");

    } catch (error) {
      setErrores(Object.values(error.response?.data?.errors || {}));
    }
  };

  // ===================================
  // 🧾 Registro
  // ===================================
  const registro = async (datos, setErrores) => {

    try {
      const { data } = await registroUsuario.create(datos);
      showToast("success", data.message);
      setErrores([]);

      await mutate();
    } catch (error) {
      console.error("Error en registro:", error.response?.data);
      setErrores(
        Object.values(error.response?.data?.errors || {
          general: ["Error al registrar usuario"],
        })
      );
    }
  };


  

  // ===================================
  // 🚪 Logout
  // ===================================
  const logout = async () => {
    try {
      await clienteAxios.post(
        "/api/logout",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      localStorage.removeItem("AUTH_TOKEN");
      await mutate(undefined, false);
      navigate("/");
    } catch (error) {
      console.error("Error en logout:", error.response?.data);
    }
  };

  // ===================================
  // 🔒 Control básico de navegación
  // ===================================
  useEffect(() => {
    if (isLoading) return;

    // Solo redirecciones básicas:
    if (middleware === "guest" && user) {
      navigate(url);
    }

    if (middleware === "auth" && error) {
      localStorage.removeItem("AUTH_TOKEN");
      navigate("/");
    }
  }, [user, error, isLoading]);
  

//TRAER ROLES 


  // ===================================
  // Retorno
  // ===================================
  return {
    user,
    isLoading,
    error,
    login,
    registro,
    logout,
  
  };
};

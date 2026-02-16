import axios from "axios";
import clienteAxios from "../config/axios";



//  Instancia centralizada de Axios
const apiCliente = axios.create({
  baseURL: clienteAxios.defaults.baseURL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

//  Interceptor para incluir el token en todas las peticiones
apiCliente.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("AUTH_TOKEN");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//  Interceptor opcional para manejar errores globales (reautenticación, 401, etc.)
apiCliente.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("⚠️ Sesión expirada. Redirigiendo al login...");
      localStorage.removeItem("AUTH_TOKEN");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

// ==========================================================
//  Módulos de API — organizados por entidad
// ==========================================================

// 🔹 Módulo de Mesas
export const registrarMesas = {
  index: () => apiCliente.get("/api/mesas"),       // Obtener todas las mesas
  show: (id) => apiCliente.get(`/api/mesas/${id}`), // Obtener una mesa específica
  create: (data) => apiCliente.post("/api/mesas", data), // Crear nueva mesa
  update: (id, data) => apiCliente.put(`/api/mesas/${id}`, data), // Actualizar mesa
  delete: (id) => apiCliente.delete(`/api/mesas/${id}`), // Eliminar mes
  //Descargar  mesas en PDF
  descargarPDF: () => apiCliente.get("/api/mesas/descargar/pdf", { responseType: 'blob' }),
};

// ==========================================================
//  Módulos  de api para acceder  a las mesas via slug
// ==========================================================
//Coloccar consolole log para verificar que se esta obteniendo el slug correctamente
export const listasMesas = {
  index: () => apiCliente.get("/api/mesas"),       // Obtener todas las mesas
//Registrar  pedidos por el usuario
createPedido: (data) => apiCliente.post("/api/pedidos-mesero", data), // Crear nuevo pedido por mesero
};


//oBtner los roles
export const obtenerRoles = {
  index: () => apiCliente.get("/api/roles"),       // Obtener todos los roles

};
export  const registroUsuario = {
  create: (data) => apiCliente.post("/api/registro", data), // Registrar nuevo usuario
  index: () => apiCliente.get("/api/users"), // Obtener todos los usuarios
  desactivate: (id) => apiCliente.put(`/api/users-delete/${id}`), // Eliminar usuario
  activate: (id) => apiCliente.put(`/api/users-activate/${id}`), // Activar usuario
  update: (id, data) => apiCliente.put(`/api/users/${id}`, data), // Actualizar usuario
  show: (id) => apiCliente.get(`/api/users/${id}`), // Obtener un usuario específico
  allUsers: () => apiCliente.get("/api/all-users"), // Obtener todos los usuarios sin paginación
};

export const settingApi = {
      // Obtener configuraciones
  update: (id, data) => apiCliente.put(`/api/settings/${id}`, data), // Actualizar configuración
  create: (data) => apiCliente.post("/api/settings", data,{
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }), // Crear configuración
};

//Pagar orden
export const pagarOrdenApi = {
  update: (id, payload) => apiCliente.put(`/api/pagar-orden/${id}`, payload), // Pagar orden
  //Pagar pedido a domicilio
  pagarDomicilio: (id, payload) => apiCliente.put(`/api/pagar-orden/${id}/domicilio`, payload), // Pagar pedido a domicilio

};

//Métodos de pago
export const metodoPagoApi = {
  index: () => apiCliente.get("/api/metodos-pago"),       // Obtener todos los métodos de pago
  show: (id) => apiCliente.get(`/api/metodos-pago/${id}`), // Obtener un método de pago específico
  create: (data) => apiCliente.post("/api/metodos-pago", data), // Crear nuevo método de pago
  update: (id, data) => apiCliente.put(`/api/metodos-pago/${id}`, data), // Actualizar método de pago
  delete: (id) => apiCliente.delete(`/api/metodos-pago/${id}`), // Eliminar método de pago
};

//REPORTES
export const reportesApi = {
  ventas: (params) => apiCliente.get("/api/reportes/ventas", { params }), // Obtener reportes de ventas
};

export const dashboardApi = {
  estadisticas: (params) => apiCliente.get("/api/reportes/dashboard", { params }), // Obtener estadísticas del dashboard
};
export const obtenerInfoRestaurante = {
  index: () => apiCliente.get(`/api/users-restaurante`),       // Obtener todos los datos de la empresa
};

export const obtenerPedidoFactura = {
  index: () => apiCliente.get("/api/pedido-facturas"),       // Obtener todos los datos de la empresa
  show: (id) => apiCliente.get(`/api/pedido-facturas/${id}`), // Obtener un pedido específico
  create: (data) => apiCliente.post("/api/pedido-facturas", data), // Crear nuevo pedido
  update: (id, data) => apiCliente.put(`/api/pedido-facturas/${id}`, data), // Actualizar pedido
  delete: (id) => apiCliente.delete(`/api/pedido-facturas/${id}`), // Eliminar pedido
};

export default apiCliente;

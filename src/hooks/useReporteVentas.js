import { useEffect, useState } from "react";

import { metodoPagoApi, registroUsuario, reportesApi } from "../services/api";

export function useReportesVentas() {
  const [filtros, setFiltros] = useState({
    desde: "",
    hasta: "",
    user_id: "",
    metodo_pago_id: "",
    cliente: ""
  });

  const [data, setData] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [metodosPago, setMetodosPago] = useState([]);

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const fetchReportes = async () => {
    setLoading(true);
    try {
      const res = await reportesApi.ventas({ ...filtros, page });
       
      setData(res.data);
    } catch (error) {
      console.error("Error cargando reportes:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const { data } = await registroUsuario.allUsers();
      console.log("Usuarios cargados:", data);
      setUsuarios(data);
    } catch (e) {
      console.error("Error cargando usuarios:", e);
    }
  };

  const fetchMetodosPago = async () => {
    try {
      const { data } = await metodoPagoApi.index();
      setMetodosPago(data);
    } catch (e) {
      console.error("Error cargando métodos:", e);
    }
  };



  useEffect(() => {
    fetchUsuarios();
    fetchMetodosPago();
  }, []);

  useEffect(() => {
    fetchReportes();
  }, [filtros, page]);

  return {
    data,
    loading,
    filtros,
    setFiltros,
    usuarios,
    metodosPago,
    page,
    setPage,
   
  };
}

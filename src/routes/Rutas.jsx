import { Route, Routes } from "react-router-dom";
import Layout from "../layouts/Layout";
import AuthLayout from "../layouts/AuthLayout";
import Registro from "../views/Registro";

import AdminLayout from "../layouts/AdminLayout";
import Ordenes from "../views/Ordenes";



import PanelAdministrativo from "../views/PanelAdministrativo";
import Mesas from "../components/Mesas";
import Login from "../views/Login";
import GestionProductos from "../views/GestionProductos";
import MesasAdmin from "../views/MesasAdmin";
import Settings from "../views/Settings";
import MetodosPago from "../views/MetodosPago";
import ReportesVentas from "../views/ReportesVentas";
import PedidosMesero from "../components/PedidoMesero";
import GestionUsuarios from "../views/GestionUsuarios";

export const Rutas = () => {
  return (
    <Routes>
      {/* Rutas envueltas en AuthLayout */}
      <Route path="/" element={<AuthLayout />}>
       
 
    

        {/* Agrega aquí más rutas que usarán AuthLayout */}
      </Route>
 <Route path="/login" element={<Login />} />
 
      {/* Otras rutas sin AuthLayout pueden ir aquí */}
      <Route path="/mesa/:slug" element={<Layout />} />

      <Route path="/admin" element={<AdminLayout />}>
    
        <Route index element={<PanelAdministrativo/>} />
        <Route path="ordenes" element={<Ordenes />} />
   
      
        <Route path="mesas" element={<Mesas />} />
        <Route path="registro" element={<GestionUsuarios/>} />
        <Route path="usuarios/crear" element={<Registro/>} />
        <Route
  path="usuarios/:userId/editar"
  element={<Registro />}
/>

        <Route path="gestionar-productos" element={<GestionProductos />} />
        <Route path="monitoreo-mesas" element={<MesasAdmin />} />

        <Route path="configuracion" element={<Settings />} />
        <Route path="metodos-pago" element={<MetodosPago/>} />
        <Route path="reportes" element={<ReportesVentas/>} />
      </Route>
          <Route path="pedidos" element={<PedidosMesero />} />
    </Routes>
  );
};

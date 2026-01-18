
import { useMesas } from "../hooks/useMesas";

import { formatearDinero } from "../helpers";
import { ModalMetodoPago } from "../components/ModalMetodoPago";
import { useState } from "react";
import { useMetodosPago } from "../hooks/useMetodosPago";
import ModalFactura from "../components/ModalFactura";

export default function MesasAdmin() {
  const { mesas, loading,pagarMesa, pedidosDomicilio, pagarDomicilio } = useMesas();
  const {metodos}=useMetodosPago();
const [modalPago, setModalPago] = useState(false);
const [mesaSeleccionada, setMesaSeleccionada] = useState(null);
const [modalFactura, setModalFactura] = useState(false);
const [datosFactura, setDatosFactura] = useState(null);
const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
const [tipoPago, setTipoPago] = useState(null); // "MESA" | "DOMICILIO"



  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600 mx-auto mb-6"></div>
            <div className="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-t-indigo-300 animate-pulse mx-auto"></div>
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold text-gray-700">Cargando mesas...</p>
            <p className="text-sm text-gray-500">Obteniendo información actualizada</p>
          </div>
        </div>
      </div>
    );
  }
const mesasVisibles = mesas.filter(
  mesa => mesa.activo || (mesa.pedidos && mesa.pedidos.length > 0)
);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="p-6 max-w-7xl mx-auto">
        
        {/* 🎨 Header Mejorado */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-1">Gestión de Mesas</h1>
              <p className="text-lg text-gray-600">Monitorea el estado en tiempo real de todas las mesas</p>
            </div>
          </div>

          {/* 📊 Stats rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Mesas Activas</p>
                  <p className="text-2xl font-bold text-green-600">
                    {mesas.filter(mesa => mesa.activo).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Mesas Inactivas</p>
                  <p className="text-2xl font-bold text-gray-600">
                    {mesas.filter(mesa => !mesa.activo).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Con Pedidos</p>
                  <p className="text-2xl font-bold text-blue-600">
                {mesasVisibles.filter(mesa => mesa.pedidos?.length > 0).length}

                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 🎯 Grid de Mesas Mejorado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {mesasVisibles.map((mesa) => (
            <div
              key={mesa.id}
              className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer transform-gpu ${
                mesa.activo 
                  ? "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-green-300 hover:border-green-400 shadow-xl shadow-green-100/50" 
                  : "bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 border-gray-200 hover:border-gray-300 shadow-xl shadow-gray-100/50"
              }`}
            >
              
              {/* ✨ Decoración superior */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${
                mesa.activo 
                  ? "bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" 
                  : "bg-gradient-to-r from-gray-300 to-gray-400"
              }`}></div>

              {/* 🏷️ Indicador de estado mejorado */}
              <div className="absolute top-4 right-4 z-10">
                <div className={`relative w-6 h-6 rounded-full shadow-lg ${
                  mesa.activo ? "bg-green-400" : "bg-gray-300"
                }`}>
                  {mesa.activo && (
                    <>
                      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping"></div>
                      <div className="absolute inset-1 bg-green-300 rounded-full animate-pulse"></div>
                      <div className="absolute inset-2 bg-white rounded-full"></div>
                    </>
                  )}
                </div>
              </div>

            <div className="p-4 h-96 flex flex-col">
  {/* HEADER COMPACTO */}
  <div className="px-2 pb-2">
    {/* Icono + Nombre + Total */}
    <div className="flex items-center justify-between mb-1">
      <div className="flex items-center gap-2">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center ${
            mesa.activo ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-base text-gray-900">{mesa.nombre}</h3>
          <p className="text-[11px] text-gray-500 font-mono bg-gray-100 px-2 py-[2px] rounded">
            {mesa.slug}
          </p>
        </div>
      </div>


    </div>

    {/* Estado */}
    <div className="flex justify-end">
            {/* TOTAL MESA */}
      {mesa.total_mesa > 0 && (
        <span className="text-sm font-semibold text-amber-500 mr-3">
          {formatearDinero(mesa.total_mesa)}
        </span>
      )}
      <span
        className={`inline-flex items-center gap-1 px-2 py-[2px] rounded-full text-[11px] font-semibold ${
          mesa.activo ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            mesa.activo ? "bg-green-500 animate-pulse" : "bg-gray-400"
          }`}
        />
        {mesa.activo ? "Activa" : "Inactiva"}
      </span>
    </div>
  </div>

  {/* LISTA DE PEDIDOS CON SCROLL */}
  {mesa.pedidos && mesa.pedidos.length > 0 && (
    <>
      <div className="mt-2 flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar max-h-60">
        {mesa.pedidos.map((pedido) => (
          <div
            key={pedido.id}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-3 shadow border border-gray-200"
          >
        <div className="flex justify-between items-center mb-1 text-sm font-semibold">
  <span className="text-green-600">
    {formatearDinero(pedido.total)}
  </span>

 
</div>


            <div className="space-y-1">
              {pedido.productos.map((prod) => (
                <div key={prod.id} className="flex justify-between text-xs">
                  <span className="text-gray-700">{prod.nombre}</span>
                
                  <span className="bg-gray-200 text-gray-700 px-2 rounded">
                    x{prod.cantidad}
                  </span>
                </div>
              ))}
            </div>



          </div>
        ))}
      </div>





      {/* BOTÓN FIJO ABAJO */}
      <button
        type="button"
        onClick={() => {
          setMesaSeleccionada(mesa);
          setTipoPago("MESA");
          setModalFactura(true);

        }}
        className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-2 rounded-xl shadow-md uppercase tracking-wide text-sm"
      >
        Pagar Mesa
      </button>
    </>
  )}
</div>


 {/* ✨ Efecto hover mejorado  → AQUI CAMBIAR */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
  
  {/* 🌟 Brillo sutil → AQUI CAMBIAR */}
  <div className="pointer-events-none absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

              {/* 🚚 PEDIDOS A DOMICILIO */}
{pedidosDomicilio.length > 0 && (
  <div className="mt-12">
    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
      🚚 Pedidos a Domicilio
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {pedidosDomicilio.map((pedido) => (
        <div
          key={pedido.id}
          className="bg-white rounded-xl p-4 shadow border border-orange-200"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-orange-600">
              {formatearDinero(pedido.total)}
            </span>

            <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-semibold">
              DOMICILIO
            </span>
          </div>

          <div className="space-y-1">
            {pedido.productos.map(prod => (
              <div key={prod.id} className="flex justify-between text-xs">
                <span>{prod.nombre}</span>
                <span className="bg-gray-200 px-2 rounded">
                  x{prod.cantidad}
                </span>
              </div>
              


            ))}
            <button
  type="button"
  onClick={() => {
    setPedidoSeleccionado(pedido);
    setTipoPago("DOMICILIO");
    setModalFactura(true);
  }}
  className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-xl shadow-md uppercase tracking-wide text-sm"
>
  Pagar Domicilio
</button>

          </div>
        </div>
      ))}
    </div>




  </div>
)}

        {/* 🚫 Estado vacío mejorado */}
        {mesas.length === 0 && (
          <div className="text-center py-20">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-slate-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 text-xl">!</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-gray-800">No hay mesas registradas</h3>
              <p className="text-gray-500 text-lg max-w-md mx-auto">
                Parece que aún no tienes mesas configuradas en tu sistema
              </p>
              <div className="pt-4">
                <button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Agregar Primera Mesa
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

{/* Modal de Factura */}
{modalFactura && (
  <ModalFactura
    onContinue={(datos) => {
      setDatosFactura(datos);
      setModalFactura(false);
      setModalPago(true); // ahora SI abre
    }}
    onClose={() => setModalFactura(false)}
  />
)}

{/* Modal de Pago */}
{modalPago && (
  <ModalMetodoPago
    metodos={metodos}
    onSelect={(idMetodo) => {

      if (tipoPago === "MESA") {
        pagarMesa(mesaSeleccionada.id, idMetodo, datosFactura);
      }

      if (tipoPago === "DOMICILIO") {
        pagarDomicilio(pedidoSeleccionado.id, idMetodo, datosFactura);
      }

      setModalPago(false);
      setDatosFactura(null);
      setMesaSeleccionada(null);
      setPedidoSeleccionado(null);
      setTipoPago(null);
    }}
    onClose={() => setModalPago(false)}
  />
)}


    </div>
  );
}
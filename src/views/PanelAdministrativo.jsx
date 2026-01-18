import { useState } from "react";
import {
  Bar,
  Line,
  Doughnut
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { useDashboardStats } from "../hooks/useDashboardStast";
import { 
  TrendingUp, 
  ShoppingCart, 
  DollarSign, 
  Activity,
  Calendar,
  ArrowUp,
  ArrowDown,
  BarChart3,
  Users,
  Clock
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function PanelAdministrativo() {
  const [range, setRange] = useState(7);
  const { stats, loading } = useDashboardStats(range);

  // Si todavía no han cargado los datos, mostramos loading profesional
  if (loading || !stats) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-6"></div>
                <div className="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-t-blue-300 animate-pulse mx-auto"></div>
              </div>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-gray-700">Cargando Dashboard</p>
                <p className="text-sm text-gray-500">Procesando datos del negocio...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Valores protegidos (si no existe, usamos 0)
  const totalRevenue = stats?.totalRevenue ?? 0;
  const totalOrders = stats?.totalOrders ?? 0;
  const avgOrderValue = stats?.avgOrderValue ?? 0;
  const actividad = stats?.actividad ?? [];
  const ventasPorDia = stats?.ventasPorDia ?? [];
  const ordenesPorDia = stats?.ordenesPorDia ?? [];

  // Preparamos datos de gráficos
  const ventasLabels = ventasPorDia.map(v => v.fecha);
  const ventasData = ventasPorDia.map(v => v.total);

  const ordenesLabels = ordenesPorDia.map(v => v.fecha);
  const ordenesData = ordenesPorDia.map(v => v.cantidad);

  const ventasChart = {
    labels: ventasLabels,
    datasets: [
      {
        label: "Ventas ($)",
        data: ventasData,
        borderColor: "#4F46E5",
        backgroundColor: "rgba(79,70,229,0.15)",
        fill: true,
        tension: 0.4
      },
    ]
  };

  const ordenesChart = {
    labels: ordenesLabels,
    datasets: [
      {
        label: "Órdenes",
        data: ordenesData,
        backgroundColor: "rgba(16,185,129,0.7)"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="p-6 max-w-7xl mx-auto">

        {/* HEADER MEJORADO */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 rounded-xl shadow-lg">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-1">Panel Administrativo</h1>
                <p className="text-lg text-gray-600">Monitorea el rendimiento de tu negocio en tiempo real</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Período:</span>
              </div>
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                className="bg-white border border-gray-300 px-4 py-2.5 rounded-lg text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value={7}>Últimos 7 días</option>
                <option value={30}>Últimos 30 días</option>
                <option value={90}>Últimos 3 meses</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPIs MEJORADOS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          {/* Ingresos Totales */}
          <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-600">Ingresos Totales</p>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  ${totalRevenue.toLocaleString()}
                </p>
                <div className="flex items-center gap-1">
                  <ArrowUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">+12.5%</span>
                  <span className="text-sm text-gray-500">vs período anterior</span>
                </div>
              </div>
            </div>
          </div>

          {/* Total Órdenes */}
          <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-600">Total Órdenes</p>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{totalOrders}</p>
                <div className="flex items-center gap-1">
                  <ArrowUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">+8.2%</span>
                  <span className="text-sm text-gray-500">vs período anterior</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket Promedio */}
          <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-600">Ticket Promedio</p>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  ${avgOrderValue.toLocaleString()}
                </p>
                <div className="flex items-center gap-1">
                  <ArrowUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">+5.1%</span>
                  <span className="text-sm text-gray-500">vs período anterior</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* GRÁFICOS MEJORADOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

          {/* Tendencia de Ventas */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Tendencia de Ventas</h2>
                  <p className="text-sm text-gray-500">Evolución de ingresos por día</p>
                </div>
              </div>
            </div>
            <div className="h-64">
              <Line 
                data={ventasChart} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: 'rgba(0,0,0,0.05)'
                      }
                    },
                    x: {
                      grid: {
                        display: false
                      }
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* Órdenes por Día */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Órdenes por Día</h2>
                  <p className="text-sm text-gray-500">Cantidad de pedidos diarios</p>
                </div>
              </div>
            </div>
            <div className="h-64">
              <Bar 
                data={ordenesChart} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: 'rgba(0,0,0,0.05)'
                      }
                    },
                    x: {
                      grid: {
                        display: false
                      }
                    }
                  }
                }}
              />
            </div>
          </div>

        </div>

        {/* ACTIVIDAD RECIENTE MEJORADA */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Actividad Reciente</h2>
                <p className="text-sm text-gray-500">Últimas transacciones del sistema</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {actividad.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay actividad reciente</h3>
                <p className="text-gray-500">Las nuevas transacciones aparecerán aquí</p>
              </div>
            ) : (
              <div className="space-y-3">
                {actividad.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <ShoppingCart className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          Orden #{item.id}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(item.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-green-600">
                        ${item.total.toLocaleString()}
                      </p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Completado
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
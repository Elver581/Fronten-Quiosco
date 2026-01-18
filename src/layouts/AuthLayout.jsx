import { Outlet, useLocation, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

import clienteAxios from '../config/axios';


const formatHour12 = (hourString) => {
  if (!hourString) return "";

  const [h, m] = hourString.split(":");
  let hour = parseInt(h, 10);
  const ampm = hour >= 12 ? "PM" : "AM";

  hour = hour % 12 || 12; // Convierte 0 a 12

  return `${hour}:${m} ${ampm}`;
};

export default function AuthLayout() {
  const [currentImage, setCurrentImage] = useState(0);
  const location = useLocation();
  const [config, setConfig] = useState(null);
const [carousel, setCarousel] = useState([]);
const [products, setProducts] = useState([]);
const [promotions, setPromotions] = useState([]);


useEffect(() => {
  const fetchData = async () => {
    try {
      const { data } = await clienteAxios.get("/api/settings");

      setConfig(data.settings);
      setCarousel(data.carousel || []);
      setProducts(data.products || []);
      setPromotions(data.promotions || []);

    } catch (error) {
      console.error("Error cargando configuración", error);
    }
  };

  fetchData();
}, []);

useEffect(() => {
  const arr = carousel.length > 0 ? carousel :[];

  const timer = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % arr.length);
  }, 4000);

  return () => clearInterval(timer);
}, [carousel]);


const carouselToShow = carousel.length > 0 ? carousel : promotions.length > 0 ? promotions : [];

  // Verificar si estamos en una ruta de autenticación
  const isAuthRoute = location.pathname === '/auth/login' || location.pathname === '/auth/registro';

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-100 relative overflow-hidden">
      
      {/* Header del Restaurante */}
      <div className="absolute top-0 left-0 right-0 bg-white/80 backdrop-blur-sm shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r to-red-600 rounded-full p-2 shadow-lg">
              <img
                className="w-full h-full object-contain"
                src={config?.logo_url} 
                alt="Logo ETS" 
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{config?.hero_highlight_title}</h1>
              <p className="text-xs text-gray-600">{config?.hero_subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm text-gray-600">📍 {config?.address}</span>
              <span className="text-sm text-gray-600">📞 {config?.phone}</span>
              <span className="text-sm text-green-600 font-medium">🕒 {formatHour12 (config?.schedule_open)}</span>
            </div>
            
            {/* Botón discreto para acceder al admin */}
            <Link
              to="/login"
              className="text-xs text-gray-400 hover:text-orange-600 transition duration-200 px-2 py-1 hover:bg-orange-50 rounded"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Contenido principal - Condicional */}
      {isAuthRoute ? (
        // Mostrar solo el formulario cuando estamos en rutas de autenticación
        <div className="min-h-screen flex items-center justify-center p-4 pt-24">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100 relative overflow-hidden">
              
              {/* Decoración del formulario */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-bl-full opacity-10"></div>
              
              {/* Botón para volver a la landing */}
              <div className="absolute top-4 left-4">
                <Link
                  to="/"
                  className="text-gray-400 hover:text-gray-600 transition duration-200"
                  title="Volver al inicio"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </Link>
              </div>

              {/* Logo en el formulario */}
              <div className="text-center mb-8">
                <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 shadow-lg">
                  <img
                    className="w-12 h-12 object-contain mx-auto"
                    src={config?.logo_url} 
                    alt="Logo ETS" 
                  />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Panel Administrativo
                </h2>
                <p className="text-gray-600">
                  Accede para gestionar tu quiosco
                </p>
              </div>

              <Outlet />
              
              {/* Footer del formulario */}
              <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-600">
                  ¿Problemas para acceder? 
                  <a href="tel:5551234567" className="text-orange-600 hover:text-orange-800 font-medium ml-1">
                    Llámanos
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Mostrar la landing page completa cuando no estamos en rutas de auth
        <>
          <div className="min-h-screen flex items-center justify-center p-4 pt-24">
            <div className="max-w-7xl w-full">
              
              {/* Sección Principal del Restaurante */}
              <div className="text-center space-y-8">
                
                {/* Encabezado Principal */}
                <div>
                  <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-6">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
                     {config?.hero_badge_text}
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  {config?.hero_title_prefix}{" "}
                    <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                     {config?.restaurant_name}
                    </span>
                  </h1>
                  
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                     {config?.welcome_message}
                  </p>
                </div>

                {/* Especialidades Rotativas - Centrado */}
            {/* CARRUSEL DEL BACKEND */}
<div className="max-w-md mx-auto">
  <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">

    {carouselToShow.length > 0 && (
      <div className="flex items-center space-x-4">
        <div className="text-5xl">
          {carouselToShow[currentImage]?.emoji || "🍽️"}
        </div>

        <div className="flex-1 text-left">
          <h3 className="text-xl font-bold mb-2">
            {carouselToShow[currentImage]?.title || "Título no disponible"}
          </h3>

          <p className="text-orange-100">
            {carouselToShow[currentImage]?.subtitle || "Descripción no disponible"}
          </p>
        </div>
      </div>
    )}

    {/* Indicadores */}
    <div className="flex space-x-2 mt-4 justify-center">
      {carouselToShow.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentImage(index)}
          className={`w-2 h-2 rounded-full transition ${
            currentImage === index ? "bg-white" : "bg-orange-300"
          }`}
        ></button>
      ))}
    </div>

  </div>
</div>


                {/* Horarios y Info */}
                <div className="max-w-md mx-auto">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl mb-2">🕐</div>
                        <div className="text-sm text-gray-600">Horarios</div>
             <div className="font-semibold text-gray-800">
  {formatHour12(config?.schedule_open)} - {formatHour12(config?.schedule_close)}
</div>

                      </div>
                      <div className="text-center">
                        <div className="text-2xl mb-2">🚗</div>
                        <div className="text-sm text-gray-600"> Domicilio</div>
                        <div className="font-semibold text-green-600">{config?.hero_badge_text}</div>
                      </div>
                    </div>
                  </div>
                </div>

               
        {/* Menú Destacado */}
<div className="max-w-2xl mx-auto">
  <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
    Nuestras Especialidades
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {products.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-xl p-6 shadow-md text-center hover:shadow-lg transition duration-200"
      >
        <div className="text-4xl mb-4">{item.emoji || "🍽️"}</div>

        <div className="text-lg font-semibold text-gray-800 mb-2">
          {item.title}
        </div>

        <div className="text-sm text-gray-600 mb-3">
          {item.subtitle || "Delicioso y recién preparado"}
        </div>

        <div className="text-orange-600 font-bold">
          Desde ${item.price_from}
        </div>
      </div>
    ))}
  </div>
</div>


                {/* Call to Action */}
                <div className="space-y-4">
              <a
  href={`https://wa.me/57${config?.cta_label}`}
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg 
             hover:from-orange-700 hover:to-red-700 transform hover:scale-105 transition duration-200 
             shadow-lg hover:shadow-xl text-lg"
>
  📱 Hacer tu Pedido Ahora
</a>

                  
                  <div className="flex justify-center space-x-6 text-sm text-gray-600">
                    <span>📞 {config?.phone}</span>
                    <span>📍 {config?.address}</span>
                    <span>🚗 {config?.delivery_note}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Elementos Decorativos - Solo en landing */}
      {!isAuthRoute && (
        <>
          {/* Badge Flotante de Promoción */}
    {/* Badge Flotante de Promoción */}
{promotions.length > 0 && (
  <div className="hidden lg:block fixed bottom-8 left-8 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl shadow-xl p-4 z-10 animate-pulse">
    <div className="flex items-center space-x-3">
      
      <div className="text-2xl">
        {promotions[0].emoji || "🎉"}
      </div>

      <div>
        <p className="font-bold">
          {promotions[0].title || "Promoción Especial"}
        </p>

        <p className="text-sm text-green-100">
          {promotions[0].subtitle || ""}
        </p>
      </div>

    </div>
  </div>
)}


          {/* Botón de WhatsApp Flotante */}
          <div className="fixed bottom-8 right-8 z-10">
            <a
              href={`https://wa.me/57${config?.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full 
                       shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-200 
                       flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
          </div>
        </>
      )}

      {/* Elementos Decorativos de Fondo */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        {/* Formas flotantes temáticas */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-orange-300 to-red-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-gradient-to-r from-red-300 to-pink-400 rounded-full opacity-25 animate-pulse" style={{animationDelay: '1s'}}></div>
        
        {/* Patrón de fondo sutil */}
        <div className="absolute inset-0 bg-food-pattern opacity-5"></div>
        
        {/* Overlays de gradiente */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-orange-200 to-transparent opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-red-200 to-transparent opacity-30 rounded-full blur-3xl"></div>
      </div>


    </div>
  )
}
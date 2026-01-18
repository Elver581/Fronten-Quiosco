import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { settingApi } from "../services/api";
const initialRestaurantConfig = {
  restaurant_name: "",
  welcome_message: "",
  logo: null,
  address: "",
  phone: "",
  email: "",
  schedule_open: "",
  schedule_close: "",
  is_open: true,
  is_open_text: "",
  delivery_enabled: true,
  delivery_status_text: "",
  delivery_note: "",
  delivery_min_amount: 0,
  hero_badge_text: "",
  hero_title_prefix: "",
  hero_highlight_title: "",
  hero_subtitle: "",
  cta_label: "",
  cta_url: "",
  whatsapp_number: "",
};

//const initialCarouselItems = [];
//const initialFeaturedProducts = [];
//const initialPromotions = [];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("restaurant");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Estado para configuración del restaurante (alineado con kiosk_settings)
  const [restaurantConfig, setRestaurantConfig] = useState({
    restaurant_name: "",
    welcome_message: "",
    logo: null,
    address: "",
    phone: "",
    email: "", // solo UI

    // Control de horario
    schedule_open: "",
    schedule_close: "",

    // Control de estado abierto/cerrado
    is_open: true, // solo UI
    is_open_text: "", // lo que se envía al backend (varchar)

    // Delivery
    delivery_enabled: true,
    delivery_status_text: "",
    delivery_note: "",
    delivery_min_amount: 0, // solo UI

    // Hero
    hero_badge_text: "",
    hero_title_prefix: "",
    hero_highlight_title: "",
    hero_subtitle: "",

    // CTA
    cta_label: "",
    cta_url: "",

    whatsapp_number: "",
  });

  // Estado para elementos del carrusel
  const [carouselItems, setCarouselItems] = useState([
    {
      id: "1",
      title: "",
      description: "",
      emoji: "🍔",
      order_index: 0,
      is_active: true,
    },
    {
      id: "2",
      title: "",
      description: "",
      emoji: "🥤",
      order_index: 1,
      is_active: true,
    },
    {
      id: "3",
      title: "",
      description: "",
      emoji: "🍰",
      order_index: 2,
      is_active: true,
    },
  ]);

  // Estado para productos destacados
  const [featuredProducts, setFeaturedProducts] = useState([
    {
      id: "1",
      title: "",
      description: "",
      emoji: "🍔",
      price_from: null,
      is_active: true,
    },
    {
      id: "2",
      title: "",
      description: "",
      emoji: "🍕",
      price_from:0,
      is_active: true,
    },
    {
      id: "3",
      title: "",
      description: "",
      emoji: "🥤",
      price_from: 0,
      is_active: true,
    },
  ]);

  // Estado para promociones
  const [promotions, setPromotions] = useState([
    {
      id: "1",
      title: "",
      description: "",
      emoji: "🎉",
      background_color: "#10B981",
      is_active: true,
    },
    {
      id: "2",
      title: "",
      description: "",
      emoji: "🚗",
      background_color: "#3B82F6",
      is_active: true,
    },
  ]);

  const tabs = [
    { id: "restaurant", name: "Restaurante", icon: "🏪" },
    { id: "carousel", name: "Carrusel", icon: "🎠" },
    { id: "products", name: "Productos", icon: "🍔" },
    { id: "promotions", name: "Promociones", icon: "🎉" },
  ];

  const emojiOptions = [
    "🍔",
    "🍕",
    "🥤",
    "🍟",
    "🌮",
    "🥗",
    "🍰",
    "☕",
    "🍗",
    "🥪",
    "🍜",
    "🍎",
  ];

  const showMessage = (msg, type = "success") => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage(""), 3000);
  };

  // -----------------------
  // Carrusel
  // -----------------------
  const addCarouselItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: "Nueva Especialidad",
      description: "Descripción de la especialidad",
      emoji: "🍔",
      order_index: carouselItems.length,
      is_active: true,
    };
    setCarouselItems([...carouselItems, newItem]);
  };

  const updateCarouselItem = (id, field, value) => {
    setCarouselItems(
      carouselItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const deleteCarouselItem = (id) => {
    setCarouselItems(carouselItems.filter((item) => item.id !== id));
  };

  const onCarouselDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(carouselItems);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({
      ...item,
      order_index: index,
    }));

    setCarouselItems(updatedItems);
  };

  // -----------------------
  // Productos destacados
  // -----------------------
  const addFeaturedProduct = () => {
    const newProduct = {
      id: Date.now().toString(),
      title: "Nuevo Producto",
      description: "Descripción del producto",
      emoji: "🍔",
      price_from: 0.0,
      is_active: true,
    };
    setFeaturedProducts([...featuredProducts, newProduct]);
  };

  const updateFeaturedProduct = (id, field, value) => {
    setFeaturedProducts(
      featuredProducts.map((product) =>
        product.id === id ? { ...product, [field]: value } : product
      )
    );
  };

  const deleteFeaturedProduct = (id) => {
    setFeaturedProducts(
      featuredProducts.filter((product) => product.id !== id)
    );
  };

  // -----------------------
  // Promociones
  // -----------------------
  const addPromotion = () => {
    const newPromotion = {
      id: Date.now().toString(),
      title: "Nueva Promoción",
      description: "Descripción de la promoción",
      emoji: "🎉",
      background_color: "#10B981",
      is_active: true,
    };
    setPromotions([...promotions, newPromotion]);
  };

  const updatePromotion = (id, field, value) => {
    setPromotions(
      promotions.map((promotion) =>
        promotion.id === id ? { ...promotion, [field]: value } : promotion
      )
    );
  };

  const deletePromotion = (id) => {
    setPromotions(promotions.filter((promotion) => promotion.id !== id));
  };

  // -------------------------------------------
  // 🔥 FUNCIÓN PRINCIPAL DE GUARDADO
  // -------------------------------------------
const handleSave = async () => {
  setIsLoading(true);

  try {
    const formData = new FormData();

    // ---------------------------
    // 🟣 GUARDAR CONFIGURACIÓN BASE
    // ---------------------------
    if (activeTab === "restaurant") {
      const settingsData = {
        restaurant_name: restaurantConfig.restaurant_name,
        welcome_message: restaurantConfig.welcome_message,
        address: restaurantConfig.address,
        phone: restaurantConfig.phone,
        is_open_text: restaurantConfig.is_open ? "Abierto" : "Cerrado",
        schedule_open: restaurantConfig.schedule_open,
        schedule_close: restaurantConfig.schedule_close,
        delivery_enabled: restaurantConfig.delivery_enabled,
        delivery_status_text: restaurantConfig.delivery_status_text,
        delivery_note: restaurantConfig.delivery_note,
        hero_badge_text: restaurantConfig.hero_badge_text,
        hero_title_prefix: restaurantConfig.hero_title_prefix,
        hero_highlight_title: restaurantConfig.hero_highlight_title,
        hero_subtitle: restaurantConfig.hero_subtitle,
        cta_label: restaurantConfig.cta_label,
        cta_url: restaurantConfig.cta_url,
        whatsapp_number: restaurantConfig.whatsapp_number,
      };

      formData.append("settings", JSON.stringify(settingsData));

      // si hay logo, lo enviamos
      if (restaurantConfig.logo) {
        formData.append("logo", restaurantConfig.logo);
      }
    }

    // ---------------------------
    // 🟡 GUARDAR CARRUSEL
    // ---------------------------
    if (activeTab === "carousel") {
      formData.append("carousel", JSON.stringify(carouselItems));
    }

    // ---------------------------
    // 🔵 GUARDAR PRODUCTOS
    // ---------------------------
    if (activeTab === "products") {
      formData.append("products", JSON.stringify(featuredProducts));
    }

    // ---------------------------
    // 🟠 GUARDAR PROMOCIONES
    // ---------------------------
    if (activeTab === "promotions") {
      formData.append("promotions", JSON.stringify(promotions));
    }
await settingApi.create(formData);

showMessage("Cambios guardados correctamente", "success");

// 🔄 LIMPIAR FORMULARIOS
setRestaurantConfig(initialRestaurantConfig);



  } catch (error) {
    console.error(error);
    showMessage("Error guardando cambios", "error");
  } finally {
    setIsLoading(false);
  }
};

  // -------------------------------------------
  // RENDER
  // -------------------------------------------

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 p-4 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              Configuración del Home
            </h1>
            <p className="text-gray-600 text-lg">
              Personaliza la experiencia de tus clientes
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={isLoading}
            className="mt-4 lg:mt-0 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 
                     disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg 
                     transition duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl
                     transform hover:scale-105 disabled:transform-none"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Guardar Cambios</span>
              </>
            )}
          </button>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl border ${
              message.type === "error"
                ? "bg-red-50 text-red-800 border-red-200"
                : "bg-green-50 text-green-800 border-green-200"
            }`}
          >
            <div className="flex items-center space-x-2">
              {message.type === "error" ? (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              <span className="font-medium">{message.text}</span>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "border-indigo-500 text-indigo-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Tab: Configuración del Restaurante */}
            {activeTab === "restaurant" && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    Información Básica
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre del Restaurante
                      </label>
                      <input
                      placeholder="ETS Quiosco"
                        type="text"
                        value={restaurantConfig.restaurant_name}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            restaurant_name: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Logo del Restaurante
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            logo: e.target.files[0],
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                      {restaurantConfig.logo && (
                        <p className="text-sm text-gray-600 mt-1">
                          Archivo seleccionado: {restaurantConfig.logo.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Slogan
                      </label>
                      <input
                      placeholder="Sabores que enamoran"
                        type="text"
                        value={restaurantConfig.welcome_message}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            welcome_message: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono
                      </label>
                      <input
                      placeholder="(555) 123-4567"
                        type="tel"
                        value={restaurantConfig.phone}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            phone: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dirección
                      </label>
                      <input
                      placeholder="Av. Principal #123"
                        type="text"
                        value={restaurantConfig.address}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            address: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

         

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título Destacado
                      </label>
                      <input
                      placeholder="ETS Quiosco"
                        type="text"
                        value={restaurantConfig.hero_highlight_title}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            hero_highlight_title: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subtítulo
                      </label>
                      <input
                      placeholder="El sabor auténtico que buscas"
                        type="text"
                        value={restaurantConfig.hero_subtitle}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            hero_subtitle: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hora de Apertura
                      </label>
                      <input
                        type="time"
                        value={restaurantConfig.schedule_open}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            schedule_open: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hora de Cierre
                      </label>
                      <input
                        type="time"
                        value={restaurantConfig.schedule_close}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            schedule_close: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Monto Mínimo para Domicilio
                      </label>
                      <input
                        placeholder="15.00"
                        type="number"
                        step="0.01"
                        value={restaurantConfig.delivery_min_amount}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            delivery_min_amount: parseFloat(
                              e.target.value || 0
                            ),
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    Estado del Servicio
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="is_open"
                        checked={restaurantConfig.is_open}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            is_open: e.target.checked,
                            is_open_text: e.target.checked
                              ? "Abierto"
                              : "Cerrado",
                          })
                        }
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                      />
                      <label
                        htmlFor="is_open"
                        className="text-sm font-medium text-gray-700"
                      >
                        Restaurante Abierto
                      </label>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="delivery_enabled"
                        checked={restaurantConfig.delivery_enabled}
                        onChange={(e) =>
                          setRestaurantConfig({
                            ...restaurantConfig,
                            delivery_enabled: e.target.checked,
                          })
                        }
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                      />
                      <label
                        htmlFor="delivery_enabled"
                        className="text-sm font-medium text-gray-700"
                      >
                        Servicio de Domicilio Habilitado
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Carrusel */}
            {activeTab === "carousel" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Elementos del Carrusel
                    </h3>
                    <p className="text-gray-600">
                      Arrastra para reordenar los elementos
                    </p>
                  </div>
                  <button
                    onClick={addCarouselItem}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center space-x-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Agregar Elemento</span>
                  </button>
                </div>

                <DragDropContext onDragEnd={onCarouselDragEnd}>
                  <Droppable droppableId="carousel">
                    {(provided) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className="space-y-4"
                      >
                        {carouselItems.map((item, index) => (
                          <Draggable
                            key={item.id}
                            draggableId={item.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={`bg-white border-2 rounded-xl p-6 transition-all duration-200 ${
                                  snapshot.isDragging
                                    ? "border-indigo-500 shadow-lg"
                                    : "border-gray-200 hover:border-gray-300"
                                }`}
                              >
                                <div className="flex items-start space-x-4">
                                  <div
                                    {...provided.dragHandleProps}
                                    className="mt-2 cursor-grab active:cursor-grabbing"
                                  >
                                    <svg
                                      className="w-5 h-5 text-gray-400"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                                      />
                                    </svg>
                                  </div>

                                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Emoji
                                      </label>
                                      <select
                                        value={item.emoji}
                                        onChange={(e) =>
                                          updateCarouselItem(
                                            item.id,
                                            "emoji",
                                            e.target.value
                                          )
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-2xl text-center"
                                      >
                                        {emojiOptions.map((emoji) => (
                                          <option key={emoji} value={emoji}>
                                            {emoji}
                                          </option>
                                        ))}
                                      </select>
                                    </div>

                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Título
                                      </label>
                                      <input
                                      placeholder="Deliciosas Hamburguesas"
                                        type="text"
                                        value={item.title}
                                        onChange={(e) =>
                                          updateCarouselItem(
                                            item.id,
                                            "title",
                                            e.target.value
                                          )
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                      />
                                    </div>

                                    <div className="md:col-span-2">
                                      <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Descripción
                                      </label>
                                      <input
                                      placeholder="Preparadas con ingredientes frescos y de calidad"
                                        type="text"
                                        value={item.description}
                                        onChange={(e) =>
                                          updateCarouselItem(
                                            item.id,
                                            "description",
                                            e.target.value
                                          )
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                      />
                                    </div>
                                  </div>

                                  <div className="flex items-center space-x-2">
                                    <input
                                      type="checkbox"
                                      checked={item.is_active}
                                      onChange={(e) =>
                                        updateCarouselItem(
                                          item.id,
                                          "is_active",
                                          e.target.checked
                                        )
                                      }
                                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                    />
                                    <span className="text-sm text-gray-600">
                                      Activo
                                    </span>
                                  </div>

                                  <button
                                    onClick={() =>
                                      deleteCarouselItem(item.id)
                                    }
                                    className="text-red-600 hover:text-red-800 p-1"
                                  >
                                    <svg
                                      className="w-5 h-5"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                      />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </div>
            )}

            {/* Tab: Productos Destacados */}
            {activeTab === "products" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Productos Destacados
                    </h3>
                    <p className="text-gray-600">
                      Productos que se mostrarán en la página principal
                    </p>
                  </div>
                  <button
                    onClick={addFeaturedProduct}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center space-x-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Agregar Producto</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="space-y-4">
                        <div className="text-center">
                          <select
                            value={product.emoji}
                            onChange={(e) =>
                              updateFeaturedProduct(
                                product.id,
                                "emoji",
                                e.target.value
                              )
                            }
                            className="text-4xl bg-transparent border-none focus:outline-none cursor-pointer"
                          >
                            {emojiOptions.map((emoji) => (
                              <option key={emoji} value={emoji}>
                                {emoji}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Título
                          </label>
                          <input
                              placeholder="Pizza Margarita"
                            type="text"
                            value={product.title}
                            onChange={(e) =>
                              updateFeaturedProduct(
                                product.id,
                                "title",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Descripción
                          </label>
                          <textarea
                            placeholder="Deliciosa pizza con queso y tomate"
                            value={product.description}
                            onChange={(e) =>
                              updateFeaturedProduct(
                                product.id,
                                "description",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg h-20 resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Precio desde ($)
                          </label>
                          <input
                              placeholder="9.99"
                            type="number"
                            step="0.01"
                            value={product.price_from}
                            onChange={(e) =>
                              updateFeaturedProduct(
                                product.id,
                                "price_from",
                                parseFloat(e.target.value || 0)
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={product.is_active}
                              onChange={(e) =>
                                updateFeaturedProduct(
                                  product.id,
                                  "is_active",
                                  e.target.checked
                                )
                              }
                              className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                            />
                            <span className="text-sm text-gray-600">
                              Activo
                            </span>
                          </div>

                          <button
                            onClick={() => deleteFeaturedProduct(product.id)}
                            className="text-red-600 hover:text-red-800 p-2"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Promociones */}
            {activeTab === "promotions" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Promociones
                    </h3>
                    <p className="text-gray-600">
                      Ofertas especiales y descuentos
                    </p>
                  </div>
                  <button
                    onClick={addPromotion}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center space-x-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Agregar Promoción</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {promotions.map((promotion) => (
                    <div
                      key={promotion.id}
                      className="bg-white border border-gray-200 rounded-xl p-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                        <div className="md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Emoji
                          </label>
                          <select
                            value={promotion.emoji}
                            onChange={(e) =>
                              updatePromotion(
                                promotion.id,
                                "emoji",
                                e.target.value
                              )
                            }
                            className="w-full text-2xl bg-transparent border border-gray-300 rounded-lg p-2 text-center"
                          >
                            {["🎉", "🚗", "💰", "⭐", "🔥", "❤️", "🎊", "🎁"].map(
                              (emoji) => (
                                <option key={emoji} value={emoji}>
                                  {emoji}
                                </option>
                              )
                            )}
                          </select>
                        </div>

                        <div className="md:col-span-3">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Título
                          </label>
                          <input
                              placeholder="Deliciosas Hamburguesas"
                            type="text"
                            value={promotion.title}
                            onChange={(e) =>
                              updatePromotion(
                                promotion.id,
                                "title",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div className="md:col-span-5">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Descripción
                          </label>
                          <textarea
                            placeholder="Preparadas con ingredientes frescos y de calidad"
                            value={promotion.description}
                            onChange={(e) =>
                              updatePromotion(
                                promotion.id,
                                "description",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg h-10 resize-none"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Color
                          </label>
                          <input
                            type="color"
                            value={promotion.background_color}
                            onChange={(e) =>
                              updatePromotion(
                                promotion.id,
                                "background_color",
                                e.target.value
                              )
                            }
                            className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                          />
                        </div>

                        <div className="md:col-span-1 flex items-end justify-between">
                          <div className="flex items-center space-x-2 mb-2">
                            <input
                              type="checkbox"
                              checked={promotion.is_active}
                              onChange={(e) =>
                                updatePromotion(
                                  promotion.id,
                                  "is_active",
                                  e.target.checked
                                )
                              }
                              className="w-4 h-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                            />
                            <span className="text-sm text-gray-600">
                              Activo
                            </span>
                          </div>

                          <button
                            onClick={() => deletePromotion(promotion.id)}
                            className="text-red-600 hover:text-red-800 p-2"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Vista previa de la promoción */}
                      <div className="mt-4 p-4 rounded-lg border-2 border-dashed border-gray-200">
                        <p className="text-sm text-gray-600 mb-2">
                          Vista previa:
                        </p>
                        <div
                          className="p-4 rounded-xl text-white shadow-lg inline-block"
                          style={{ backgroundColor: promotion.background_color }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">
                              {promotion.emoji}
                            </div>
                            <div>
                              <p className="font-bold">{promotion.title}</p>
                              <p className="text-sm opacity-90">
                                {promotion.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

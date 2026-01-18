// utils/toast.js
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Slide } from "react-toastify";

export const showToast = (type, message) => {
  const baseStyle = {
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "500",
    padding: "12px 16px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
    color: "#fff",
  };

  const config = {
    position: "top-center",
    autoClose: 3000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    transition: Slide,
  };

  switch (type) {
    case "success":
      toast.success(message, {
        ...config,
        style: { ...baseStyle, background: "#198754" }, // verde
      });
      break;
    case "error":
      toast.error(message, {
        ...config,
        style: { ...baseStyle, background: "#dc3545" }, // rojo
      });
      break;
    case "info":
      toast.info(message, {
        ...config,
        style: { ...baseStyle, background: "#0d6efd" }, // azul
      });
      break;
    case "warning":
      toast.warning(message, {
        ...config,
        style: { ...baseStyle, background: "#ffc107", color: "#222" }, // amarillo
      });
      break;
    default:
      toast(message, {
        ...config,
        style: { ...baseStyle, background: "#6c757d" }, // gris
      });
      break;
  }
};

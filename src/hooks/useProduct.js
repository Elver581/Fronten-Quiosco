import { data } from "autoprefixer";
import clienteAxios from "../config/axios"
import { Await } from "react-router-dom";
import { toast } from "react-toastify";
import useSWR from "swr";
import { useEffect, useState } from "react";



function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
export const useProduct=()=>{
    
const token = localStorage.getItem('AUTH_TOKEN');
  // Estados
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [perpage, setPerpage] = useState(10);

  // Aplicar debounce solo al search
  const debouncedSearch = useDebounce(search);

  // Construcción SEGURA de la URL
  const buildUrl = () => {
    const params = new URLSearchParams();
    params.append("page", currentPage);

    if (debouncedSearch && debouncedSearch.trim() !== "") {
      params.append("search", debouncedSearch.trim());
    }

    if (category && category !== "") {
      params.append("category", category);
    }

    params.append("perpage", perpage);

    return `/api/productos-all?${params.toString()}`;
  };

  const url = buildUrl();

  // Fetcher function
  const fetcher = (url) =>
    clienteAxios(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => res.data);

  // SWR hook
  const { data, error, isLoading, mutate } = useSWR(url, fetcher);

  // Reset page cuando cambia la búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Datos procesados
  const productos = data?.data?.data || [];
  const totalRecords = data?.data?.total || 0;
  const totalPages = data?.data?.last_page || 1;
  const perPage = data?.data?.per_page || 10;

  // Funciones
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const getPageNumbers = () => {
    const range = [];
    const maxPagesToShow = 5;
    const start = Math.max(currentPage - 2, 1);
    const end = Math.min(start + maxPagesToShow - 1, totalPages);

    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  };

  const clearSearch = () => {
    setSearch("");
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setCurrentPage(1);
  };

  //ACTUALIZAR FUNCION PARA AGREGAGAR USWR
  
    const registroProducto = async (formData, setErrores)=>{
        try {
            const  respuesta  = await clienteAxios.post('/api/create-products', formData, {
              headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${localStorage.getItem('AUTH_TOKEN')}`,
              },
            });
            setErrores({});
            console.log('Respuesta Exitosa',respuesta )
            toast(respuesta.data.message)
          } catch (error) {
            if(error.response.data.errors){
              const erroresPorCampo ={}
              Object.keys(error.response.data.errors).forEach((campo)=>{
                erroresPorCampo[campo]=error.response.data.errors[campo][0]
              })
              setErrores(erroresPorCampo)
              console.log('Errores', erroresPorCampo)
            }
    
          }
    }

//Actualizar producto
//Actualizar producto
const actualizarProducto = async (id, formData, setErrores) => {
  try {
    // Laravel necesita override cuando usas archivos
    formData.append("_method", "PUT");

    const respuesta = await clienteAxios.post(
      `/api/productos-update/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("AUTH_TOKEN")}`,
        },
      }
    );

    setErrores({});
    toast(respuesta.data.message);
  } catch (error) {
    if (error.response?.data?.errors) {
      const erroresPorCampo = {};

      Object.keys(error.response.data.errors).forEach((campo) => {
        erroresPorCampo[campo] = error.response.data.errors[campo][0];
      });

      setErrores(erroresPorCampo);
    }
  }
};


    
    // Eliminar producto
    const eliminarProducto = async (id) => {
      try {
        const respuesta = await clienteAxios.delete(`/api/productos-delete/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('AUTH_TOKEN')}`,
          },
        });
        toast(respuesta.data.message);
      } catch (error) {
        console.error('Error al eliminar producto:', error);
      }
    };

    const registroCategoria = async(formData, setErrores)=>{
      const token = localStorage.getItem('AUTH_TOKEN')

      try {
  
        const respuesta = await clienteAxios.post('/api/categorias',formData,{
          headers:{
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer  ${token}`,
          }
        })  

        setErrores({})

        toast(respuesta.data.message)
        
      } catch (error) {
        if( error.response && error.response.data.errors){
          const erroresPorCampo ={}
          Object.keys(error.response.data.errors).forEach((campo)=>{
            erroresPorCampo[campo]=error.response.data.errors[campo][0]
          })
          setErrores(erroresPorCampo)
          console.log('Errores', erroresPorCampo)
        }
      
      }
    }


    return{
 // Estados
    currentPage,
    search,
    category,
    perpage,
    
    // Datos
    productos,
    totalRecords,
    totalPages,
    perPage,
    
    // Estados de SWR
    data,
    error,
    isLoading,
    
    // Funciones de control
    setCurrentPage,
    setSearch,
    setCategory,
    setPerpage,
    handlePageChange,
    getPageNumbers,
    clearSearch,
    clearFilters,
    mutate,
      
      registroProducto,
      registroCategoria,
      actualizarProducto,
      eliminarProducto,

    // Flags útiles
    hasResults: productos.length > 0,
    hasSearch: Boolean(search),
    isEmpty: productos.length === 0 && !isLoading,
    isSearching: Boolean(debouncedSearch),



    }
}
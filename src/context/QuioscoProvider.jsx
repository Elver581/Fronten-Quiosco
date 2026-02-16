import { createContext, useState, useEffect } from "react"
import clienteAxios from "../config/axios"
import { showToast } from "../helpers/showToast"

const QuioscoContext = createContext()

const QuioscoProvider = ({ children }) => {
    const [categorias, setCategorias] = useState([])
    const [categoriaActual, setCategoriaActual] = useState(null)
    const [modal, setModal] = useState(false)
    const [producto, setProducto] = useState({}) // ✅ Corregido: objeto en lugar de array
    const [pedido, setPedido] = useState([])
    const [total, setTotal] = useState(0)
    const [mesa, setMesa] = useState(null);

    useEffect(() => {
        const nuevoTotal = pedido.reduce((total, producto) => (producto.precio * producto.cantidad) + total, 0)
        setTotal(nuevoTotal)
    }, [pedido])


    const getTokenByModo = (modo = 'mesa') => {
    if (modo === 'mesa') {
        return localStorage.getItem('mesa_token');
    }
    return localStorage.getItem('AUTH_TOKEN');
};


  const obtenerCategorias = async (modo = 'mesa') => {
    const token = getTokenByModo(modo);
    if (!token) return;

    try {
        const { data } = await clienteAxios.get('/api/categorias', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        setCategorias(data.data);
        setCategoriaActual(data.data[0] ?? null);

    } catch (error) {
        console.error('Error al obtener categorías:', error);
    }
};


    const handleClickCategoria = id => {
        const categoria = categorias.filter(categoria => categoria.id === id)[0]
        setCategoriaActual(categoria)
    }

    const handleClicModal = () => {
        setModal(!modal)
    }

    const handleSetProducto = producto => {
        setProducto(producto)
    }

    const handleAgregarPedido = ({ categoria_id, observacion, ...producto }, cantidad) => {
        setPedido(prevPedido => {
            const productoExistente = prevPedido.find(item => item.id === producto.id);

            if (productoExistente) {
                // Si el producto ya existe, actualizamos la cantidad con la nueva cantidad seleccionada
                showToast('success', 'Pedido actualizado')
                return prevPedido.map(item =>
                    item.id === producto.id
                        ? { ...item, cantidad, observacion: observacion ?? item.observacion }
                        : item
                );
            } else {
                // Si el producto no existe en el pedido, agregarlo con la cantidad seleccionada
                showToast('success', 'Agregado al Pedido')
                return [...prevPedido, { ...producto, cantidad, observacion }];
            }
        });
    };

    // ✅ FUNCIÓN CORREGIDA PARA EDITAR CANTIDADES
    const handleEditarCantidad = (id, nuevaCantidad) => {
        if (nuevaCantidad <= 0) {
            handleEliminarProductoPedido(id);
            return;
        }
        
        setPedido(prevPedido => 
            prevPedido.map(producto => 
                producto.id === id 
                    ? { ...producto, cantidad: nuevaCantidad }
                    : producto
            )
        );
        showToast('success', 'Cantidad actualizada');
    };

    // ✅ FUNCIÓN ADICIONAL PARA EDITAR PRODUCTO (ABRIR MODAL)
    const handleEditarProducto = id => {
        const ProductoActualizar = pedido.filter(product => product.id === id)[0]
        setProducto(ProductoActualizar)
        setModal(!modal)
    }

    const handleEliminarProductoPedido = id => {
        const pedidoActualizado = pedido.filter(producto => producto.id !== id)
        setPedido(pedidoActualizado)
        showToast('success', 'Eliminado del Pedido')
    }

    const handleSubmitNuevaOrden = async () => {
        const token = localStorage.getItem('mesa_token')
        if (!token) {
            showToast('error', 'No hay token de autorización')
            return;
        }

        if (pedido.length === 0) {
            showToast('error', 'El pedido está vacío')
            return;
        }

        try {
           const { data } = await clienteAxios.post('/api/pedidos-cliente', {
                mesa_id: mesa?.id,
                total,
                productos: pedido.map(producto => ({
                    id: producto.id,
                    cantidad: producto.cantidad,
                    observacion: producto.observacion
                }))
            }, { 
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
       
            showToast('success', data.message)
            setTimeout(() => {
                setPedido([])
            }, 1000)

        } catch (error) {
            console.error('Error al enviar pedido:', error)
            showToast('error', error.response?.data?.message || 'Error al enviar el pedido')
        }
    }

    const limpiarPedido = () => {
        setPedido([]);
        setTotal(0);
    };

    const handleClickCompletarPedido = async id => {
        const token = localStorage.getItem('AUTH_TOKEN')
        if (!token) {
            showToast('error', 'No autorizado')
            return;
        }

        try {
            await clienteAxios.put(`/api/pedidos-update/${id}`, null, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            showToast('success', 'Pedido Completado')
        } catch (error) {
            console.error('Error al completar el pedido:', error)
            showToast('error', 'Error al completar el pedido')
        }
    }

    const handleClickProductoAgotado = async id => {
        const token = localStorage.getItem('AUTH_TOKEN')
        if (!token) {
            showToast('error', 'No autorizado')
            return;
        }

        try {
            const response = await clienteAxios.put(`/api/products/${id}`, null, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const updatedProduct = response.data.producto
            
            // Actualizar la lista de productos en el estado
            setProducto((prevProductos) => {
                if (!Array.isArray(prevProductos)) {
                    console.log('No es un array', prevProductos)
                    return updatedProduct // ✅ Si no es array, devolver el producto actualizado
                }
                return prevProductos.map(producto => 
                    producto.id === updatedProduct.id ? updatedProduct : producto
                )
            })
            
            showToast('success', 'Estado del producto actualizado')
        } catch (error) {
           console.error('Error al actualizar el producto:', error)
           showToast('error', 'Error al actualizar el producto')
        }
    }

    return (
        <QuioscoContext.Provider
            value={{
                categorias,
                categoriaActual,
                handleClickCategoria,
                handleClicModal,
                modal,
                producto,
                handleSetProducto,
                pedido,
                handleAgregarPedido,
                handleEditarCantidad, // ✅ Función corregida
                handleEditarProducto, // ✅ Nueva función para abrir modal
                handleEliminarProductoPedido,
                total,
                handleSubmitNuevaOrden,
                handleClickCompletarPedido,
                handleClickProductoAgotado,
                obtenerCategorias,
                mesa,
                setMesa,
                limpiarPedido
            }}>
            {children}
        </QuioscoContext.Provider>
    )
}

export { QuioscoProvider }
export default QuioscoContext
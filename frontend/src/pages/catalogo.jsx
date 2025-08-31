import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ThemeContext } from '../context/Tema';
import ProductModal from '../components/ProductModal';

const Catalogo = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriaFiltro, setCategoriaFiltro] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const { darkMode } = useContext(ThemeContext);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/productos?page=1&limit=20');
        setProductos(response.data.data);
      } catch (error) {
        console.error('Error al obtener productos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  const abrirModal = (producto) => {
    setProductoSeleccionado(producto);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setProductoSeleccionado(null);
  };

  if (loading) return (
    <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <p className={`text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>Cargando productos...</p>
    </div>
  );

  const productosFiltrados = categoriaFiltro
    ? productos.filter(p => p.categoria === categoriaFiltro)
    : productos;

  const categorias = [...new Set(productos.map(p => p.categoria))];

  const renderEstrellas = (calificacion) => {
    const estrellas = [];
    for (let i = 1; i <= 5; i++) {
      estrellas.push(
        <span key={i} className={`text-sm ${i <= calificacion ? 'text-yellow-400' : darkMode ? 'text-gray-500' : 'text-gray-300'}`}>
          ★
        </span>
      );
    }
    return estrellas;
  };

  return (
    <>
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} py-8`}>
        <div className="container mx-auto px-4">
          
          {/* Botones de navegación */}
          <div className="flex gap-4 mb-6">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                darkMode 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
            >
              ← Inicio
            </Link>
            
            <Link 
              to="/about" 
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                darkMode 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
            >
              ℹ️ Acerca de
            </Link>
          </div>

          <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Catálogo de Productos
          </h2>

          <div className={`mb-8 p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <label className={`mr-3 font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Filtrar por categoría:
            </label>
            <select
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              className={`border rounded px-3 py-2 ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-800 border-gray-300'}`}
            >
              <option value="">Todas las categorías</option>
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productosFiltrados.map((producto) => {
              const precioFinal = producto.oferta ? (producto.precio - producto.descuento) : producto.precio;

              return (
                <div key={producto.sku} className={`border rounded-lg p-4 shadow hover:shadow-lg transition-all duration-300 relative ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}>
                  
                  {producto.oferta === 1 && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                      Oferta
                    </span>
                  )}

                  <img
                    src={producto.imagen_principal}
                    alt={producto.nombre}
                    className="w-full h-48 object-cover mb-4 rounded cursor-pointer"
                    onClick={() => abrirModal(producto)}
                  />

                  <h3 className={`font-semibold text-lg mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {producto.nombre}
                  </h3>
                  
                  <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'} line-clamp-2`}>
                    {producto.descripcion}
                  </p>

                  <div className="mb-3">{renderEstrellas(producto.calificacion || 0)}</div>

                  {producto.oferta ? (
                    <p className="mb-3">
                      <span className={`line-through mr-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        ${producto.precio.toFixed(2)}
                      </span>
                      <span className="font-bold text-indigo-600">${precioFinal.toFixed(2)}</span>
                    </p>
                  ) : (
                    <p className="mb-3 font-bold text-indigo-600">${producto.precio.toFixed(2)}</p>
                  )}

                  <p className={`text-sm font-medium ${
                    producto.stock > 0 
                      ? darkMode ? 'text-green-400' : 'text-green-600' 
                      : 'text-red-500'
                  }`}>
                    {producto.stock > 0 ? `Stock: ${producto.stock}` : 'Agotado'}
                  </p>

                  <button 
                    onClick={() => abrirModal(producto)}
                    className={`w-full mt-4 py-2 rounded-lg font-semibold transition-colors ${
                      darkMode 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                        : 'bg-indigo-500 hover:bg-indigo-600 text-white'
                    }`}
                  >
                    Ver detalles
                  </button>
                </div>
              );
            })}
          </div>

          {/* Modal */}
          {productoSeleccionado && (
            <ProductModal
              producto={productoSeleccionado}
              isOpen={modalAbierto}
              onClose={cerrarModal}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Catalogo;
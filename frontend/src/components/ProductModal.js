import React from 'react';
import { ThemeContext } from '../context/Tema';

const ProductModal = ({ producto, isOpen, onClose }) => {
  const { darkMode } = React.useContext(ThemeContext);

  if (!isOpen || !producto) return null;

  const precioFinal = producto.oferta === 1 ? (producto.precio - producto.descuento) : producto.precio;
  const ahorro = producto.descuento;

  // Función para mostrar estrellas
  const renderEstrellas = (calificacion) => {
    const estrellas = [];
    for (let i = 1; i <= 5; i++) {
      estrellas.push(
        <span key={i} className={`text-lg ${i <= calificacion ? 'text-yellow-400' : darkMode ? 'text-gray-500' : 'text-gray-300'}`}>
          ★
        </span>
      );
    }
    return estrellas;
  };

  // Determinar categoría basada en categoria_id
  const getCategoria = (categoriaId) => {
    switch(categoriaId) {
      case 1: return 'Tecnología';
      case 2: return 'Ropa y Calzado';
      case 3: return 'Hogar y Muebles';
      default: return 'General';
    }
  };

  // Generar imágenes adicionales para la galería (simuladas)
  const imagenesAdicionales = [
    producto.imagen_principal,
    producto.imagen_principal,
    producto.imagen_principal
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
      }`}>
        
        {/* Botón de cerrar */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 p-2 rounded-full ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          }`}
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Imagen del producto */}
          <div className="relative">
            {producto.oferta === 1 && (
              <span className="absolute top-2 left-2 bg-red-600 text-white text-sm font-bold px-3 py-1 rounded">
                🔥 Oferta Especial
              </span>
            )}
            <img
              src={producto.imagen_principal}
              alt={producto.nombre}
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
            
            {/* Galería de imágenes adicionales */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {imagenesAdicionales.map((imagen, index) => (
                <div key={index} className={`border rounded p-1 cursor-pointer ${
                  darkMode ? 'border-gray-600 hover:border-gray-400' : 'border-gray-300 hover:border-gray-500'
                }`}>
                  <img 
                    src={imagen} 
                    alt={`Vista ${index + 1}`} 
                    className="w-full h-16 object-cover rounded"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Información del producto */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">{producto.nombre}</h2>
              <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                SKU: {producto.sku}
              </p>
            </div>

            {/* Calificación */}
            <div>
              <div className="flex items-center mb-2">
                {renderEstrellas(producto.calificacion || 0)}
                <span className="ml-2 text-sm">
                  {producto.calificacion || 0}/5 ({Math.floor(Math.random() * 100) + 1} reseñas)
                </span>
              </div>
            </div>

            {/* Precio */}
            <div className="space-y-2">
              {producto.oferta === 1 ? (
                <>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-indigo-600">
                      ${precioFinal.toFixed(2)}
                    </span>
                    <span className="line-through text-gray-400 text-lg">
                      ${producto.precio.toFixed(2)}
                    </span>
                    <span className={`text-sm font-semibold px-2 py-1 rounded ${
                      darkMode ? 'bg-green-800 text-green-200' : 'bg-green-100 text-green-800'
                    }`}>
                      Ahorras ${ahorro.toFixed(2)}
                    </span>
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-green-300' : 'text-green-600'}`}>
                    ⚡ Oferta limitada por tiempo
                  </p>
                </>
              ) : (
                <span className="text-3xl font-bold text-indigo-600">
                  ${producto.precio.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock */}
            <div className={`p-3 rounded-lg ${
              producto.stock > 0 
                ? darkMode ? 'bg-green-900/30' : 'bg-green-100' 
                : darkMode ? 'bg-red-900/30' : 'bg-red-100'
            }`}>
              <p className={`font-semibold ${
                producto.stock > 0 
                  ? darkMode ? 'text-green-300' : 'text-green-700' 
                  : 'text-red-600'
              }`}>
                {producto.stock > 0 ? `✅ En stock: ${producto.stock} unidades disponibles` : '❌ Producto agotado'}
              </p>
              {producto.stock > 0 && producto.stock < 10 && (
                <p className={`text-xs mt-1 ${darkMode ? 'text-yellow-300' : 'text-yellow-600'}`}>
                  ⚠️ ¡Quedan pocas unidades!
                </p>
              )}
            </div>

            {/* Descripción completa */}
            <div>
              <h3 className="font-semibold mb-2">Descripción:</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {producto.descripcion}
              </p>
            </div>

            {/* Especificaciones */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h3 className="font-semibold mb-3">Especificaciones:</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-medium">Categoría:</span>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{getCategoria(producto.categoria_id)}</p>
                </div>
                <div>
                  <span className="font-medium">SKU:</span>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{producto.sku}</p>
                </div>
                <div>
                  <span className="font-medium">Calificación:</span>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{producto.calificacion}/5 estrellas</p>
                </div>
                <div>
                  <span className="font-medium">Estado:</span>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                    {producto.oferta === 1 ? 'En oferta' : 'Precio regular'}
                  </p>
                </div>
                <div>
                  <span className="font-medium">Disponibilidad:</span>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                    {producto.stock > 0 ? 'Disponible' : 'Agotado'}
                  </p>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3 pt-4">
              <button className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                producto.stock > 0
                  ? darkMode 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                    : 'bg-indigo-500 hover:bg-indigo-600 text-white'
                  : 'bg-gray-400 cursor-not-allowed text-white'
              }`}
              disabled={producto.stock === 0}
              >
                🛒 Agregar al Carrito
              </button>
              
              <button className={`py-3 px-4 rounded-lg font-semibold transition-colors border ${
                darkMode 
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-red-400' 
                  : 'border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-red-500'
              }`}>
                ❤️
              </button>
            </div>

            {/* Información adicional */}
            <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} pt-2`}>
              <p>• Envío gratis en compras mayores a $500</p>
              <p>• Devoluciones gratis dentro de los 30 días</p>
              <p>• Pago seguro con tarjeta de crédito/débito</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
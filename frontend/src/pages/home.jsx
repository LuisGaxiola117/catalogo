import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/Tema';

export default function Home() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6 py-12">
        <div className={`text-center p-8 rounded-2xl shadow-lg ${
          darkMode 
            ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' 
            : 'bg-gradient-to-br from-white to-blue-50 border border-blue-100'
        }`}>
          
          <h2 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Bienvenido al Catálogo de Productos
          </h2>
          
          <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Descubre nuestra amplia selección de productos con las mejores ofertas
          </p>

          {/* Botones de navegación */}
          <div className="flex justify-center gap-4 mb-12">
            <Link 
              to="/catalogo" 
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                darkMode 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                  : 'bg-indigo-500 hover:bg-indigo-600 text-white'
              }`}
            >
              📦 Ver Catálogo
            </Link>
            
            <Link 
              to="/about" 
              className={`px-6 py-3 rounded-lg font-semibold transition-all border ${
                darkMode 
                  ? 'border-indigo-400 text-indigo-300 hover:bg-indigo-800' 
                  : 'border-indigo-300 text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              ℹ️ Acerca de
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <div className="text-4xl mb-4">🛒</div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Productos Variados
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Amplia gama de categorías y productos
              </p>
              <Link 
                to="/catalogo" 
                className={`text-sm mt-3 inline-block ${
                  darkMode ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                Ver productos →
              </Link>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <div className="text-4xl mb-4">💰</div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Mejores Precios
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Ofertas exclusivas y descuentos especiales
              </p>
              <Link 
                to="/catalogo" 
                className={`text-sm mt-3 inline-block ${
                  darkMode ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                Ver ofertas →
              </Link>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <div className="text-4xl mb-4">⭐</div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Calidad Garantizada
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Productos con las mejores calificaciones
              </p>
              <Link 
                to="/about" 
                className={`text-sm mt-3 inline-block ${
                  darkMode ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                Saber más →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/Tema';

export default function About() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen px-6 py-8 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'}`}>
      <div className="max-w-4xl mx-auto">
        
        {/* Botones de navegación */}
        <div className="flex gap-4 mb-8">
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
            to="/catalogo" 
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              darkMode 
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                : 'bg-indigo-500 hover:bg-indigo-600 text-white'
            }`}
          >
             Ver Catálogo
          </Link>
        </div>

        <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>
          Acerca de este proyecto desarrollado en React con Tailwind con base de datos en SQLite3
        </h2>
        
        <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
          <p className="text-lg mb-4">
            Este es un catálogo de productos moderno desarrollado con las siguientes tecnologías:
          </p>
          
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li><span className="font-semibold">React:</span> Biblioteca principal para la interfaz de usuario</li>
            <li><span className="font-semibold">Tailwind CSS:</span> Framework de CSS para estilos responsivos</li>
            <li><span className="font-semibold">SQLite3:</span> Base de datos ligera y eficiente</li>
            <li><span className="font-semibold">Node.js/Express:</span> Backend para la API REST</li>
            <li><span className="font-semibold">Axios:</span> Cliente HTTP para las peticiones a la API</li>
          </ul>

          <h3 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-green-300' : 'text-green-600'}`}>
            Características principales:
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className={`p-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
              <h4 className="font-semibold mb-2"> Tema claro/oscuro</h4>
              <p className="text-sm">Interfaz adaptable con persistencia de preferencias</p>
            </div>
            
            <div className={`p-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
              <h4 className="font-semibold mb-2"> Catálogo dinámico</h4>
              <p className="text-sm">Productos con imágenes, precios y calificaciones</p>
              <Link 
                to="/catalogo" 
                className={`text-xs mt-2 inline-block ${
                  darkMode ? 'text-blue-300 hover:text-blue-200' : 'text-blue-600 hover:text-blue-800'
                }`}
              >
                Ver catálogo →
              </Link>
            </div>
            
            <div className={`p-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-purple-50'}`}>
              <h4 className="font-semibold mb-2">Filtros en tiempo real</h4>
              <p className="text-sm">Búsqueda y filtrado por categorías</p>
            </div>
            
            <div className={`p-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-yellow-50'}`}>
              <h4 className="font-semibold mb-2"> Responsive design</h4>
              <p className="text-sm">Adaptable a dispositivos móviles y desktop</p>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} mb-6`}>
            <h4 className={`font-semibold mb-2 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>
              ¿Quieres explorar el catálogo?
            </h4>
            <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-indigo-600'}`}>
              Descubre todos nuestros productos y ofertas especiales
            </p>
            <Link 
              to="/catalogo"
              className={`px-4 py-2 rounded text-sm font-semibold ${
                darkMode 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                  : 'bg-indigo-500 hover:bg-indigo-600 text-white'
              }`}
            >
              Ir al Catálogo
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
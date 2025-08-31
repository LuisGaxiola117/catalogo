import React, { useContext } from 'react';
import { ThemeContext } from '../context/Tema'; // SIN puntos al inicio

export default function Layout({ children }) {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      
      <header className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white p-6 rounded-b-2xl shadow-lg flex items-center justify-between">
        <h1 className="text-xl font-bold">Catálogo de Productos</h1>
        
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
        >
          {darkMode ? '🌙' : '☀️'}
        </button>
      </header>

      <main className={`flex-1 p-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        {children}
      </main>

      <footer className={`text-center p-4 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
        Catalogo de productos prueba
      </footer>
    </div>
  );
}
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Importar configuración de BD y modelos
const { initDatabase, closeDatabase } = require('./config/database-sqlite');
const Producto = require('./models/producto-sqlite'); 

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
  origin: process.env.CORS_ORIGINS?.split(',') || [
    'http://localhost:3000', 
    'http://localhost:5173',
    'http://localhost:4173'
  ],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de logging mejorado
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const userAgent = req.get('User-Agent') || 'Unknown';
  
  console.log(`[${timestamp}] ${method} ${url} - ${userAgent.split(' ')[0]}`);
  next();
});

// Middleware de manejo de errores
const errorHandler = (err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] ERROR:`, err);
  
  res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? {
      message: err.message,
      stack: err.stack
    } : 'Error interno'
  });
};

// Ruta de salud del servidor
app.get('/', async (req, res) => {
  try {
    const stats = await Producto.getStats();
    
    res.json({
      status: 'success',
      message: 'API del Catálogo de Productos funcionando correctamente',
      version: '1.0.0',
      database: 'SQLite',
      stats: stats,
      endpoints: [
        'GET /api/productos - Obtener todos los productos (paginado)',
        'GET /api/productos/:id - Obtener producto específico',
        'GET /api/categorias - Obtener categorías',
        'GET /api/productos/categoria/:categoria - Filtrar por categoría',
        'GET /api/productos/buscar?q=termino - Buscar productos',
        'GET /api/stats - Obtener estadísticas'
      ],
      examples: [
        `${req.protocol}://${req.get('host')}/api/productos?page=1&limit=5`,
        `${req.protocol}://${req.get('host')}/api/productos/1`,
        `${req.protocol}://${req.get('host')}/api/categorias`,
        `${req.protocol}://${req.get('host')}/api/productos/categoria/Electrónicos`,
        `${req.protocol}://${req.get('host')}/api/productos/buscar?q=iphone`
      ]
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error obteniendo información del servidor'
    });
  }
});

// GET /api/stats - Estadísticas del sistema
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await Producto.getStats();
    
    res.json({
      status: 'success',
      data: stats,
      message: 'Estadísticas obtenidas correctamente'
    });
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error obteniendo estadísticas'
    });
  }
});

// GET /api/productos - Todos los productos con paginación
app.get('/api/productos', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    // Validar parámetros
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), 50); // Máximo 50 por página
    
    const result = await Producto.getAll(pageNum, limitNum);
    
    res.json({
      status: 'success',
      data: result.productos,
      message: `${result.productos.length} productos encontrados`,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error obteniendo productos'
    });
  }
});

// GET /api/productos/:id - Producto específico
app.get('/api/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'ID de producto inválido'
      });
    }
    
    const producto = await Producto.getById(parseInt(id));
    
    if (!producto) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }
    
    res.json({
      status: 'success',
      data: producto,
      message: 'Producto encontrado'
    });
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error obteniendo producto'
    });
  }
});

// GET /api/categorias - Lista de categorías
app.get('/api/categorias', async (req, res) => {
  try {
    const categorias = await Producto.getCategorias();
    
    res.json({
      status: 'success',
      data: categorias,
      message: `${categorias.length} categorías disponibles`
    });
  } catch (error) {
    console.error('Error obteniendo categorías:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error obteniendo categorías'
    });
  }
});

// GET /api/productos/categoria/:categoria - Filtrar por categoría
app.get('/api/productos/categoria/:categoria', async (req, res) => {
  try {
    const { categoria } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), 50);
    
    const result = await Producto.getByCategoria(categoria, pageNum, limitNum);
    
    if (result.productos.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `No se encontraron productos en la categoría "${categoria}"`
      });
    }
    
    res.json({
      status: 'success',
      data: result.productos,
      message: `${result.productos.length} productos encontrados en la categoría "${categoria}"`,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Error filtrando por categoría:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error filtrando productos por categoría'
    });
  }
});

// GET /api/productos/buscar?q=termino - Búsqueda por texto
app.get('/api/productos/buscar', async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;
    
    if (!q || q.trim() === '') {
      return res.status(400).json({
        status: 'error',
        message: 'Término de búsqueda requerido'
      });
    }
    
    if (q.trim().length < 2) {
      return res.status(400).json({
        status: 'error',
        message: 'El término de búsqueda debe tener al menos 2 caracteres'
      });
    }
    
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), 50);
    
    const result = await Producto.buscar(q.trim(), pageNum, limitNum);
    
    res.json({
      status: 'success',
      data: result.productos,
      message: `${result.pagination.total} productos encontrados para "${q}"`,
      pagination: result.pagination,
      searchTerm: q.trim()
    });
  } catch (error) {
    console.error('Error en búsqueda:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error realizando búsqueda'
    });
  }
});

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada',
    availableRoutes: [
      'GET /',
      'GET /api/productos',
      'GET /api/productos/:id',
      'GET /api/categorias',
      'GET /api/productos/categoria/:categoria',
      'GET /api/productos/buscar?q=termino',
      'GET /api/stats'
    ]
  });
});

// Middleware de manejo de errores
app.use(errorHandler);

// Iniciar servidor
const startServer = async () => {
  try {
    console.log('Iniciando servidor...');
    
    // Inicializar base de datos
    await initDatabase();
    
    app.listen(PORT, () => {
      console.log('');
      console.log('Servidor iniciado correctamente');
      console.log(`URL: http://localhost:${PORT}`);
      console.log(`Base de datos: SQLite`);
      console.log(`Archivo BD: ${require('path').join(__dirname, 'database.sqlite')}`);
      console.log(` API Documentación: http://localhost:${PORT}`);
      console.log('');
      console.log(' Endpoints disponibles:');
      console.log(`   GET  http://localhost:${PORT}/api/productos`);
      console.log(`   GET  http://localhost:${PORT}/api/productos/:id`);
      console.log(`   GET  http://localhost:${PORT}/api/categorias`);
      console.log(`   GET  http://localhost:${PORT}/api/productos/categoria/:categoria`);
      console.log(`   GET  http://localhost:${PORT}/api/productos/buscar?q=termino`);
      console.log(`   GET  http://localhost:${PORT}/api/stats`);
      console.log('');
      console.log(' Ejemplos de uso:');
      console.log(`   curl http://localhost:${PORT}/api/productos?page=1&limit=5`);
      console.log(`   curl http://localhost:${PORT}/api/productos/1`);
      console.log(`   curl http://localhost:${PORT}/api/productos/buscar?q=iphone`);
      console.log('');
    });
  } catch (error) {
    console.error('Error iniciando servidor:', error);
    process.exit(1);
  }
};

// Manejo graceful de cierre
process.on('SIGINT', async () => {
  console.log('\n Cerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n Cerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
  console.error('Error no capturado:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Promise rechazada no manejada en:', promise, 'razón:', reason);
  process.exit(1);
});

startServer();
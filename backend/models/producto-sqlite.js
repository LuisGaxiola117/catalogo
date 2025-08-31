const { executeQuery, getQuery } = require('../config/database-sqlite');

class Producto {
  // Obtener todos los productos con paginación
  static async getAll(page = 1, limit = 10, categoria = null, busqueda = null) {
    const offset = (page - 1) * limit;
    let whereClause = 'WHERE p.activo = 1';
    let params = [];
    
    // Filtro por categoría
    if (categoria) {
      whereClause += ' AND c.nombre = ?';
      params.push(categoria);
    }
    
    // Filtro por búsqueda
    if (busqueda) {
      whereClause += ' AND (p.nombre LIKE ? OR p.descripcion LIKE ? OR p.sku LIKE ?)';
      const searchTerm = `%${busqueda}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    
    const countQuery = `
      SELECT COUNT(*) as total 
      FROM productos p 
      LEFT JOIN categorias c ON p.categoria_id = c.id 
      ${whereClause}
    `;
    
    const dataQuery = `
      SELECT 
        p.id,
        p.nombre,
        p.descripcion,
        p.precio,
        c.nombre as categoria,
        p.imagen_principal,
        p.calificacion,
        p.stock,
        p.oferta,
        p.descuento,
        p.sku,
        p.fecha_creacion,
        p.activo
      FROM productos p 
      LEFT JOIN categorias c ON p.categoria_id = c.id 
      ${whereClause}
      ORDER BY p.fecha_creacion DESC 
      LIMIT ? OFFSET ?
    `;
    
    try {
      // Contar total de registros
      const countResult = await getQuery(countQuery, params);
      const total = countResult.total;
      
      // Obtener datos paginados
      params.push(parseInt(limit), parseInt(offset));
      const productos = await executeQuery(dataQuery, params);
      
      // Obtener imágenes para cada producto
      for (let producto of productos) {
        producto.imagenes = await this.getImagenes(producto.id);
      }
      
      return {
        productos,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / limit),
          hasNext: offset + limit < total,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      throw new Error(`Error obteniendo productos: ${error.message}`);
    }
  }
  
  // Obtener producto por ID
  static async getById(id) {
    const query = `
      SELECT 
        p.id,
        p.nombre,
        p.descripcion,
        p.precio,
        c.nombre as categoria,
        p.imagen_principal,
        p.calificacion,
        p.stock,
        p.oferta,
        p.descuento,
        p.sku,
        p.fecha_creacion,
        p.activo
      FROM productos p 
      LEFT JOIN categorias c ON p.categoria_id = c.id 
      WHERE p.id = ? AND p.activo = 1
    `;
    
    try {
      const producto = await getQuery(query, [id]);
      
      if (!producto) {
        return null;
      }
      
      producto.imagenes = await this.getImagenes(producto.id);
      
      return producto;
    } catch (error) {
      throw new Error(`Error obteniendo producto: ${error.message}`);
    }
  }
  
  // Obtener imágenes de un producto
  static async getImagenes(productoId) {
    const query = `
      SELECT id, url, orden, es_principal 
      FROM producto_imagenes 
      WHERE producto_id = ? 
      ORDER BY orden ASC
    `;
    
    try {
      const imagenes = await executeQuery(query, [productoId]);
      return imagenes.map(img => ({
        id: img.id,
        url: img.url,
        orden: img.orden
      }));
    } catch (error) {
      throw new Error(`Error obteniendo imágenes: ${error.message}`);
    }
  }
  
  // Obtener productos por categoría
  static async getByCategoria(categoria, page = 1, limit = 10) {
    return await this.getAll(page, limit, categoria);
  }
  
  // Buscar productos
  static async buscar(termino, page = 1, limit = 10) {
    return await this.getAll(page, limit, null, termino);
  }
  
  // Obtener todas las categorías
  static async getCategorias() {
    const query = 'SELECT nombre FROM categorias WHERE activa = 1 ORDER BY nombre';
    
    try {
      const categorias = await executeQuery(query);
      return categorias.map(c => c.nombre);
    } catch (error) {
      throw new Error(`Error obteniendo categorías: ${error.message}`);
    }
  }
  
  // Obtener estadísticas rápidas
  static async getStats() {
    try {
      const totalProductos = await getQuery('SELECT COUNT(*) as count FROM productos WHERE activo = 1');
      const totalCategorias = await getQuery('SELECT COUNT(*) as count FROM categorias WHERE activa = 1');
      const productosEnOferta = await getQuery('SELECT COUNT(*) as count FROM productos WHERE activo = 1 AND oferta = 1');
      const stockTotal = await getQuery('SELECT SUM(stock) as total FROM productos WHERE activo = 1');
      
      return {
        totalProductos: totalProductos.count,
        totalCategorias: totalCategorias.count,
        productosEnOferta: productosEnOferta.count,
        stockTotal: stockTotal.total || 0
      };
    } catch (error) {
      throw new Error(`Error obteniendo estadísticas: ${error.message}`);
    }
  }
}

module.exports = Producto;
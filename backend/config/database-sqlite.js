const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');

// Crear conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(' Error conectando a SQLite:', err.message);
  } else {
    console.log(' Conectado a SQLite exitosamente');
  }
});

// Habilitar foreign keys
db.run('PRAGMA foreign_keys = ON');

// Función para ejecutar queries con promesas
const executeQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

// Función para ejecutar queries de inserción/actualización
const runQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });
};

// Función para obtener un solo registro
const getQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

// Inicializar tablas
const initDatabase = async () => {
  try {
    console.log(' Inicializando base de datos SQLite...');
    
    // Crear tabla categorias
    await runQuery(`
      CREATE TABLE IF NOT EXISTS categorias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT UNIQUE NOT NULL,
        descripcion TEXT,
        activa BOOLEAN DEFAULT 1,
        fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
        fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Crear tabla productos
    await runQuery(`
      CREATE TABLE IF NOT EXISTS productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT,
        precio DECIMAL(10, 2) NOT NULL,
        categoria_id INTEGER,
        imagen_principal TEXT,
        calificacion DECIMAL(2, 1) DEFAULT 0.0,
        stock INTEGER DEFAULT 0,
        oferta BOOLEAN DEFAULT 0,
        descuento DECIMAL(10, 2) DEFAULT 0.00,
        sku TEXT UNIQUE NOT NULL,
        fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
        fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP,
        activo BOOLEAN DEFAULT 1,
        FOREIGN KEY (categoria_id) REFERENCES categorias(id)
      )
    `);
    
    // Crear tabla producto_imagenes
    await runQuery(`
      CREATE TABLE IF NOT EXISTS producto_imagenes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        producto_id INTEGER NOT NULL,
        url TEXT NOT NULL,
        orden INTEGER DEFAULT 0,
        es_principal BOOLEAN DEFAULT 0,
        fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
      )
    `);
    
    // Crear índices para mejor rendimiento
    await runQuery(`CREATE INDEX IF NOT EXISTS idx_productos_categoria ON productos(categoria_id)`);
    await runQuery(`CREATE INDEX IF NOT EXISTS idx_productos_activo ON productos(activo)`);
    await runQuery(`CREATE INDEX IF NOT EXISTS idx_productos_precio ON productos(precio)`);
    await runQuery(`CREATE INDEX IF NOT EXISTS idx_productos_stock ON productos(stock)`);
    await runQuery(`CREATE INDEX IF NOT EXISTS idx_imagenes_producto ON producto_imagenes(producto_id)`);
    
    // Verificar si ya hay datos
    const categorias = await getQuery('SELECT COUNT(*) as count FROM categorias');
    
    if (categorias.count === 0) {
      console.log(' Base de datos vacía, insertando datos iniciales...');
      await seedDatabase();
    } else {
      console.log('Base de datos ya contiene datos');
    }
    
    console.log('Base de datos SQLite inicializada correctamente');
  } catch (error) {
    console.error('Error inicializando base de datos:', error);
    throw error;
  }
};

// Poblar base de datos con datos iniciales
const seedDatabase = async () => {
  try {
    console.log('Poblando base de datos con datos iniciales...');
    
    // Insertar categorías
    const categoriasData = [
      { nombre: 'Electrónicos', descripcion: 'Dispositivos electrónicos, smartphones, laptops, accesorios' },
      { nombre: 'Ropa y Calzado', descripcion: 'Prendas de vestir, zapatos, accesorios de moda' },
      { nombre: 'Hogar y Jardín', descripcion: 'Muebles, decoración, electrodomésticos, jardinería' }
    ];
    
    for (let categoria of categoriasData) {
      await runQuery(
        'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)', 
        [categoria.nombre, categoria.descripcion]
      );
    }
    
    // Insertar productos
      const productos = [
        {
          nombre: 'iPhone 15 Pro',
          descripcion: 'El iPhone más avanzado con chip A17 Pro, sistema de cámaras profesional y diseño de titanio resistente.',
          precio: 1199.99,
          categoria_id: 1,
          imagen_principal: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.8,
          stock: 15,
          oferta: 1,
          descuento: 100.00,
          sku: 'IPHONE15PRO-128GB'
        },
        {
          nombre: 'MacBook Air M2',
          descripcion: 'Ultraportátil con chip M2, pantalla Liquid Retina de 13.6 pulgadas y hasta 18 horas de batería.',
          precio: 1099.99,
          categoria_id: 1,
          imagen_principal: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.7,
          stock: 8,
          oferta: 0,
          descuento: 0.00,
          sku: 'MACBOOKAIR-M2-256GB'
        },
        {
          nombre: 'Nike Air Max 270',
          descripcion: 'Zapatillas deportivas con amortiguación Air Max visible y diseño moderno para uso diario.',
          precio: 150.00,
          categoria_id: 2,
          imagen_principal: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.5,
          stock: 25,
          oferta: 1,
          descuento: 30.00,
          sku: 'NIKE-AIRMAX270-42'
        },
        {
          nombre: 'Adidas Ultraboost 22',
          descripcion: 'Zapatillas para running con tecnología BOOST y parte superior Primeknit adaptable.',
          precio: 180.00,
          categoria_id: 2,
          imagen_principal: 'https://images.unsplash.com/photo-1546200843-d3a4e1e0103d?q=80&w=1123&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.6,
          stock: 18,
          oferta: 0,
          descuento: 0.00,
          sku: 'ADIDAS-ULTRABOOST22-43'
        },
        {
          nombre: 'Sofá Modular Gris',
          descripcion: 'Sofá modular de 3 plazas en tela gris, cómodo y elegante para cualquier sala de estar.',
          precio: 899.99,
          categoria_id: 3,
          imagen_principal: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.3,
          stock: 5,
          oferta: 1,
          descuento: 150.00,
          sku: 'SOFA-MODULAR-GRIS-3P'
        },
        {
          nombre: 'Mesa de Comedor Roble',
          descripcion: 'Mesa de comedor rectangular en madera de roble natural para 6 personas, acabado premium.',
          precio: 650.00,
          categoria_id: 3,
          imagen_principal: 'https://images.unsplash.com/photo-1717416700879-805562f2e7b9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.4,
          stock: 12,
          oferta: 0,
          descuento: 0.00,
          sku: 'MESA-ROBLE-6P-RECT'
        },
        {
          nombre: 'Samsung Galaxy S24 Ultra',
          descripcion: 'Smartphone premium con S Pen integrado, cámara de 200MP y pantalla AMOLED de 6.8 pulgadas.',
          precio: 1299.99,
          categoria_id: 1,
          imagen_principal: 'https://images.unsplash.com/photo-1706372124839-f35d821ccd24?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.9,
          stock: 20,
          oferta: 0,
          descuento: 0.00,
          sku: 'SAMSUNG-S24ULTRA-256GB'
        },
        {
          nombre: 'Chaqueta Cuero Negro',
          descripcion: 'Chaqueta de cuero genuino en color negro, estilo clásico motero con cremalleras metálicas.',
          precio: 280.00,
          categoria_id: 2,
          imagen_principal: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.2,
          stock: 10,
          oferta: 1,
          descuento: 50.00,
          sku: 'CHAQUETA-CUERO-NEG-L'
        },
        {
          nombre: 'Lámpara de Pie Moderna',
          descripcion: 'Lámpara de pie con diseño minimalista, base de mármol y pantalla de lino blanco.',
          precio: 185.00,
          categoria_id: 3,
          imagen_principal: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.1,
          stock: 7,
          oferta: 0,
          descuento: 0.00,
          sku: 'LAMPARA-PIE-MARMOL-BL'
        },
        {
          nombre: 'Audífonos Sony WH-1000XM5',
          descripcion: 'Audífonos inalámbricos con cancelación de ruido líder en la industria y hasta 30 horas de batería.',
          precio: 399.99,
          categoria_id: 1,
          imagen_principal: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          calificacion: 4.7,
          stock: 30,
          oferta: 1,
          descuento: 80.00,
          sku: 'SONY-WH1000XM5-BLACK'
        }
      ];
    
    for (let producto of productos) {
      const result = await runQuery(`
        INSERT INTO productos 
        (nombre, descripcion, precio, categoria_id, imagen_principal, calificacion, stock, oferta, descuento, sku)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        producto.nombre,
        producto.descripcion,
        producto.precio,
        producto.categoria_id,
        producto.imagen_principal,
        producto.calificacion,
        producto.stock,
        producto.oferta,
        producto.descuento,
        producto.sku
      ]);
      
      // Insertar imagen principal
      await runQuery(`
        INSERT INTO producto_imagenes (producto_id, url, orden, es_principal)
        VALUES (?, ?, 0, 1)
      `, [result.id, producto.imagen_principal]);
    }
    
    // Insertar algunas imágenes adicionales
    const imagenesAdicionales = [
      { producto_id: 1, url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500', orden: 1 },
      { producto_id: 1, url: 'https://images.unsplash.com/photo-1605236453806-b25e7d5d0b01?w=500', orden: 2 },
      { producto_id: 3, url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', orden: 1 },
      { producto_id: 5, url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500', orden: 1 }
    ];
    
    for (let img of imagenesAdicionales) {
      await runQuery(`
        INSERT INTO producto_imagenes (producto_id, url, orden, es_principal)
        VALUES (?, ?, ?, 0)
      `, [img.producto_id, img.url, img.orden]);
    }
    
    console.log(' Datos iniciales insertados correctamente');
  } catch (error) {
    console.error('Error poblando base de datos:', error);
    throw error;
  }
};

// Función para cerrar la conexión
const closeDatabase = () => {
  return new Promise((resolve) => {
    db.close((err) => {
      if (err) {
        console.error('Error cerrando base de datos:', err.message);
      } else {
        console.log('Conexión a SQLite cerrada');
      }
      resolve();
    });
  });
};

module.exports = {
  db,
  executeQuery,
  runQuery,
  getQuery,
  initDatabase,
  closeDatabase
};
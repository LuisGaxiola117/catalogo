export const getProductos = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/productos'); // URL de tu backend
      if (!response.ok) {
        throw new Error('Error al obtener productos');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };
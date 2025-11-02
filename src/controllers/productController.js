import Product from '../models/productModel.js';
import Category from '../models/categoryModel.js';


export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Product.find({}).populate('categoria');
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los productos', error });
  }
};


export const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria } = req.body;

    // Validar que la categoría exista
    const categoriaExistente = await Category.findById(categoria);
    if (!categoriaExistente) {
      return res.status(404).json({ message: 'La categoría especificada no existe' });
    }

    const nuevoProducto = new Product({
      nombre,
      descripcion,
      precio,
      categoria // Guardamos el ID de la categoría
    });

    const productoGuardado = await nuevoProducto.save();
    res.status(201).json(productoGuardado);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear el producto', error });
  }
};

export const actualizarProducto = async (req, res) => {
  try {
    const producto = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el producto', error });
  }
};

export const eliminarProducto = async (req, res) => {
  try {
    const producto = await Product.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    await producto.deleteOne();
    res.status(200).json({ message: 'Producto eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el producto', error });
  }
};
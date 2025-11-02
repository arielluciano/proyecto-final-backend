import Category from '../models/categoryModel.js';


export const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Category.find({});
    res.status(200).json(categorias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las categorías', error });
  }
};

export const crearCategoria = async (req, res) => {
  try {
    const { nombre } = req.body;

    // Validar si la categoría ya existe
    const categoriaExistente = await Category.findOne({ nombre });
    if (categoriaExistente) {
      return res.status(400).json({ message: 'La categoría ya existe' });
    }

    const nuevaCategoria = new Category({ nombre });
    const categoriaGuardada = await nuevaCategoria.save();

    res.status(201).json(categoriaGuardada);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear la categoría', error });
  }
};

export const actualizarCategoria = async (req, res) => {
  try {
    const { nombre } = req.body;
    const categoria = await Category.findByIdAndUpdate(
      req.params.id,
      { nombre },
      { new: true, runValidators: true }
    );

    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }

    res.status(200).json(categoria);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la categoría', error });
  }
};

export const eliminarCategoria = async (req, res) => {
  try {
    const categoria = await Category.findById(req.params.id);

    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }

    await categoria.deleteOne();

    res.status(200).json({ message: 'Categoría eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la categoría', error });
  }
};
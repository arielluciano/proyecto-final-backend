import express from 'express';
import { obtenerCategorias, crearCategoria, eliminarCategoria, actualizarCategoria } from '../controllers/categoryController.js';

const router = express.Router();

// Ruta para obtener todas las categorías y para crear una nueva
router.route('/')
  .get(obtenerCategorias)
  .post(crearCategoria);

router.route('/:id')
  .delete(eliminarCategoria)
  .put(actualizarCategoria);
  
export default router;
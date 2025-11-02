import express from 'express';
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../controllers/productController.js';

const router = express.Router();

router.route('/')
  .get(obtenerProductos)
  .post(crearProducto);

router.route('/:id')
  .put(actualizarProducto)
  .delete(eliminarProducto);

export default router;
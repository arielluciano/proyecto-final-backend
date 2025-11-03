import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import conectarDB from './src/config/conexion.js'; // Ruta corregida
import categoryRoutes from './src/routes/categoryRoute.js';
import productRoutes from './src/routes/productRoute.js';

// 1. Inicializaciones
const app = express();
const PORT = process.env.PORT || 4000;

// 2. Conectar a la base de datos
conectarDB();

// 3. Middlewares
app.use(cors()); // Habilita CORS 
app.use(express.json()); // Permite al servidor entender JSON

// 4. Rutas
app.get('/', (req, res) => {
  res.send('¡API de la Barbería funcionando!');
});

app.use('/api/categorias', categoryRoutes);
app.use('/api/servicios', productRoutes);


// 5. Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
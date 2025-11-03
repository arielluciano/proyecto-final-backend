import mongoose from 'mongoose';
import 'dotenv/config'

const conectarDB = async ()=> {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Base de datos conectada correctamente');
    } catch(error){
        console.error('Error al conectar la base de datos: ', error);
    }
};

export default conectarDB;
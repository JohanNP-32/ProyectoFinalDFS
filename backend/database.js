const mongoose = require('mongoose');
let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
        console.log('Usando conexión a BD existente');
        return;
    }
    try {
        const db = await mongoose.connect(process.env.MONGO_URI);
        isConnected = db.connections[0].readyState;
        console.log('BD conectada');
    } catch (error) {
        console.log('Error de conexión:', error);
    }
};
module.exports = connectDB;
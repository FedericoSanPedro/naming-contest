import { MongoClient } from 'mongodb';

import config from './config';

const client = new MongoClient(config.mongodbUri);

let connectedClient: MongoClient | undefined;

export const connectClient = async () => {
    try {
        if (connectedClient) {
            return connectedClient.db(config.DATABASE_NAME);
        }
        await client.connect();
        await client.db(config.DATABASE_NAME).command({ ping: 1 });
        console.log('Conexión a MongoDB establecida');
        
        connectedClient = client;

        return client.db(config.DATABASE_NAME)
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        throw error;
    }
};

export const stopClient = async () => {
    try {
        await connectedClient?.close();
        console.log('Conexión a MongoDB cerrada');
    } catch (error) {
        console.error('Error al cerrar la conexión a MongoDB:', error);
        throw error;
    }  
};

export default client;
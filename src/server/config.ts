console.log("Cargando configuración...");

export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
export const DATABASE_NAME = process.env.DATABASE_NAME || 'namingContest';

export default {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    appName: 'Naming Contest',
    mongodbUri: MONGODB_URI,
    DATABASE_NAME: DATABASE_NAME,
};
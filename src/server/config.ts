console.log("Cargando configuración...");

export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
export const DATABASE_NAME = process.env.DATABASE_NAME || 'namingContest';
export const API_SERVER_URL = process.env.API_SERVER_URL || 'http://localhost:3000/api';

export default {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    appName: 'Naming Contest',
    mongodbUri: MONGODB_URI,
    DATABASE_NAME: DATABASE_NAME,
    API_SERVER_URL: API_SERVER_URL,
};
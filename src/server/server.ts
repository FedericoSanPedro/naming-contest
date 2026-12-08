import express from 'express';
import os from 'node:os';
import config from './config';
import apiRouter from './api-router';
import serverRender from './render';

const server = express()

server.use(express.static("dist"));
server.use(express.static("public"));

server.set("view engine", "ejs");

server.use("/api", apiRouter);

server.get(['/', "/contest/:contestId"], async (req, res) => {
    const {initialMarkup, initialData} = await serverRender(req);
    res.render('index',{
        initialMarkup,
        initialData,
    });
});

const PORT = config.port || 3000;

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`,
        `\nEntorno: ${config.env}`,
        `\nNombre de la aplicación: ${config.appName}`,
        `\nHostname: ${os.hostname()}`,
    );
});

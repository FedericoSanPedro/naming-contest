# Naming Contest

App para proponer y votar nombres en concursos. Usa **Express + EJS** en el servidor, **React** en el cliente (empaquetado con **Webpack**), **MongoDB** como base de datos (vía **Docker**) y **TypeScript** en todo el proyecto.

Este README es también una guía paso a paso de cómo se fue armando el proyecto.

---

## Cómo correr el proyecto

Requisitos: Node.js y Docker.

```bash
npm install                          # instala las dependencias
docker compose up                    # levanta MongoDB en el puerto 27017
npx tsnd src/dev/load-test-data.ts   # (opcional) carga datos de prueba en la base
```

Después, en **dos terminales separadas**:

```bash
npm run dev:server    # servidor Express en http://localhost:3000
npm run dev:bundler   # Webpack en modo watch: compila src/index.tsx -> dist/main.js
```

Si la página se queda en `loading...`, revisá la terminal del bundler: seguramente hay un error de compilación y no se generó `dist/main.js`.

---

## Guía paso a paso

### 1. Inicializar el proyecto

```bash
npm init
npm i typescript
npm i -D eslint prettier
```

- `tsconfig.json`: configuración de TypeScript.
- `prettier.config.js`: reglas de formato del código.

### 2. Servidor con Express

```bash
npm i express ejs
npm i -D ts-node-dev @types/express @types/node

mkdir src src/server dist
```

- `ts-node-dev` (`tsnd`) corre TypeScript directamente y reinicia el servidor al guardar cambios.
- `@types/...` son los tipos de TypeScript para librerías escritas en JavaScript.
- `src/server/config.ts`: configuración (puerto, entorno, URI de Mongo).
- `src/server/server.ts`: servidor Express, sirve archivos estáticos desde `dist/` y renderiza `views/index.ejs`.

Script en `package.json`:

```json
"dev:server": "tsnd src/server/server.ts"
```

### 3. Base de datos con MongoDB + Docker

```bash
npm i mongodb
docker compose up
```

- `docker-compose.yml`: define el contenedor de Mongo en el puerto `27017`.
- `src/server/db.ts`: funciones `connectClient` y `stopClient` para conectarse a la base.
- `src/dev/load-test-data.ts`: borra la colección `contests` y carga datos de prueba.

```bash
npx tsnd src/dev/load-test-data.ts
```

### 4. React + Webpack

```bash
npm i react react-dom
npm i webpack webpack-cli ts-loader
npm i -D @types/react @types/react-dom
```

- `src/index.tsx`: punto de entrada de React; monta el componente `App` en el `<div id="app">`.
- `webpack.config.js`: toma `src/index.tsx`, lo compila con `ts-loader` y genera `dist/main.js`.
- `views/index.ejs`: HTML base que carga `main.js`.

Script en `package.json`:

```json
"dev:bundler": "webpack --watch --mode development"
```

---

## Diferencias con la guía original (versiones nuevas)

El proyecto usa versiones más nuevas que las de la guía, y hubo que ajustar algunas cosas:

- **TypeScript 6** ya no acepta algunas opciones viejas del `tsconfig.json`:
  - `target: "es5"` → `"es2020"`
  - `moduleResolution: "node"` → `"nodenext"` (junto con `module: "nodenext"`)
  - se quitó `downlevelIteration`
- **TypeScript 6 activa `strict` por defecto**, así que `document.getElementById("app")` puede ser `null`. Por eso se usa `!`:
  ```tsx
  const container = document.getElementById("app")!;
  ```
- **React 18+** usa `createRoot` de `react-dom/client` (no `ReactDOM.render`).
- **Hay que instalar `@types/react` y `@types/react-dom`**; sin ellos, el JSX aparece con errores.

---

## Comandos de Git

```bash
git add .
git commit -m "mensaje"
git push -u origin main   # la primera vez
git push                  # las siguientes
```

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

### 5. ESLint para TypeScript y React

```bash
npm i -D eslint@9 @eslint/js@9 globals @typescript-eslint/parser eslint-plugin-react eslint-plugin-react-hooks
```

- `eslint.config.js`: configuración de ESLint (formato nuevo, "flat config"). Las carpetas a ignorar van en `ignores`.
- `@typescript-eslint/parser`: permite que ESLint entienda TypeScript.
- `eslint-plugin-react` y `eslint-plugin-react-hooks`: reglas para React.

Para revisar el código:

```bash
npx eslint .
```

> La guía original usa `.eslintrc.js` y `.eslintignore`. Ese formato ya no existe en las versiones nuevas: ver [ESLint](#eslint-de-eslintrcjs-a-eslintconfigjs) en la sección siguiente.

---

## Por qué la guía original ya no funciona tal cual

La guía tiene unos 2 años, y en el mundo de JavaScript eso alcanza para que cambien varias cosas.

`npm i paquete` **siempre instala la última versión** del paquete. La guía se escribió con las versiones de ese momento (TypeScript 5, ESLint 8, etc.). Al seguirla hoy se instalan TypeScript 6, ESLint 10 y React 19, que cambiaron configuraciones y dejaron de aceptar cosas viejas.

### Cómo reconocer y resolver estos problemas

- **Error `ERESOLVE` al instalar**: un paquete pide otra versión de algo que ya tenés instalado. El mensaje lo dice en la línea `peer eslint@"^3 || ... || ^9.7"`, que significa "solo funciono con ESLint hasta la versión 9".
- **Ver qué versiones soporta un paquete**:
  ```bash
  npm view eslint-plugin-react peerDependencies
  ```
- **Instalar una versión específica**: agregar `@versión` al nombre.
  ```bash
  npm i -D eslint@9
  ```
- **Evitar `--force` y `--legacy-peer-deps`**: hacen que la instalación "pase", pero el paquete puede no funcionar después.
- **Leer los mensajes de deprecación**: suelen decir qué opción cambió y qué usar en su lugar (por ejemplo, los errores `TS5107` de TypeScript).

### Cambios que hubo que hacer en este proyecto

#### TypeScript 6

Ya no acepta algunas opciones viejas del `tsconfig.json`:

| Guía (viejo)               | Ahora                                                   |
| -------------------------- | ------------------------------------------------------- |
| `target: "es5"`            | `target: "es2020"`                                      |
| `moduleResolution: "node"` | `moduleResolution: "nodenext"` (y `module: "nodenext"`) |
| `downlevelIteration: true` | se quitó                                                |

También activa el modo `strict` por defecto. Por eso `document.getElementById("app")` puede devolver `null`, y hay que avisarle a TypeScript que el elemento existe con `!`:

```tsx
const container = document.getElementById("app")!;
```

#### React 19

- Se usa `createRoot` de `react-dom/client` (en lugar del viejo `ReactDOM.render`).
- Hay que instalar `@types/react` y `@types/react-dom`; sin ellos, el JSX aparece con errores en el editor y el bundler no compila.

#### ESLint: de `.eslintrc.js` a `eslint.config.js`

Este es el cambio más grande:

- **ESLint 9** introdujo un formato de configuración nuevo ("flat config") en un solo archivo, `eslint.config.js`.
- **ESLint 10** directamente eliminó el formato viejo: ignora `.eslintrc.js` y `.eslintignore`.
- **`eslint-plugin-react` todavía no soporta ESLint 10**, por eso `npm i eslint-plugin-react` daba error `ERESOLVE`.

Solución: usar **ESLint 9** y pasar la configuración al formato nuevo. Así se traduce cada parte:

| `.eslintrc.js` (guía)                       | `eslint.config.js` (ahora)                             |
| ------------------------------------------- | ------------------------------------------------------ |
| `.eslintignore` (archivo aparte)            | `{ ignores: [...] }` dentro de la config               |
| `parser: "@typescript-eslint/parser"`       | `languageOptions.parser` (importado con `require`)     |
| `env: { browser: true, node: true }`        | `languageOptions.globals` usando el paquete `globals`  |
| `plugins: [...]` + `extends: [...]` (texto) | se importan los plugins y se usan sus `configs.flat`   |
| `extends: ["eslint:recommended"]`           | `js.configs.recommended` del paquete `@eslint/js`      |
| `rules: { ... }`                            | igual, `rules: { ... }`                                |

---

npm i axios

npm i @types/cors


## Comandos de Git

```bash
git add .
git commit -m "mensaje"
git push -u origin main   # la primera vez
git push                  # las siguientes
```

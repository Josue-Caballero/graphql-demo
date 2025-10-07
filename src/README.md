# Instrucciones para levantar el proyecto

Este proyecto utiliza GraphQL y está desarrollado en TypeScript. Sigue los pasos a continuación para levantar el proyecto correctamente.

## Requisitos previos

- Node.js (versión 16 o superior)
- npm (gestor de paquetes de Node.js)

## Pasos para levantar el proyecto

1. Clona el repositorio en tu máquina local:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   ```

2. Navega al directorio del proyecto:
   ```bash
   cd carpeta_repositorio
   ```

3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```

4. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Accede al servidor GraphQL en tu navegador en la siguiente URL:
   ```
   http://localhost:4000
   ```

¡Listo! Ahora puedes comenzar a trabajar con el proyecto.

Consultas de ejemplo:

```graphql
query {
  books {
    title,
    author
  }
}

mutation {
  addBook( newBook: {
    title: "El jugador", 
    author: "Fiodor Dostoievski"
  }) {
    title,
    author
  }
}
```

# ejemplo-react

Ejemplo mínimo de React (Vite) que consume el endpoint de rutinas de
`crossfit-api`. Sin estilos, solo para mostrar la conexión con el backend.

## Requisitos

- Node.js 18 o superior.
- El backend `crossfit-api` debe estar corriendo en `http://localhost:8080`.

## Arrancar

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`. Pide las rutinas a
`http://localhost:8080/api/rutinas` y las muestra en pantalla.

Si ves "Error al cargar las rutinas", revisa que el backend esté levantado.

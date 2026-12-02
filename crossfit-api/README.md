# crossfit-api

API mínima en Spring Boot con rutinas de CrossFit, base de datos H2 en memoria
precargada con datos, lista para consumir desde React.

## Requisitos

- Java 17 o superior (tienes Java 21). No necesitas instalar Maven: usa el wrapper.

## Arrancar

En Windows (PowerShell), dentro de la carpeta del proyecto:

```powershell
.\mvnw.cmd spring-boot:run
```

La primera vez descarga Maven y las dependencias; luego arranca en segundos.
El servidor queda en `http://localhost:8080`.

## Endpoints

| Método | Ruta                 | Descripción                       |
|--------|----------------------|-----------------------------------|
| GET    | `/api/rutinas`       | Lista todas las rutinas           |
| GET    | `/api/rutinas/{id}`  | Devuelve una rutina por su id     |

Ejemplo de respuesta de `GET /api/rutinas`:

```json
[
  {
    "id": 1,
    "nombre": "Fran",
    "descripcion": "WOD clasico de intensidad alta, al tiempo (21-15-9)",
    "ejercicios": "Thrusters 43kg; Pull-ups",
    "nivel": "Avanzado",
    "duracionMinutos": 10
  }
]
```

El campo `ejercicios` es una cadena con los movimientos separados por `;`
(fácil de dividir en React con `.split(';')`).

## Consola H2

Disponible en `http://localhost:8080/h2-console`:

- JDBC URL: `jdbc:h2:mem:crossfit`
- Usuario: `sa`
- Contraseña: *(vacía)*

Los datos están en `src/main/resources/data.sql` y se recargan en cada arranque.

## Uso desde React

CORS ya está habilitado para todos los orígenes, así que desde React:

```js
const res = await fetch("http://localhost:8080/api/rutinas");
const rutinas = await res.json();
```

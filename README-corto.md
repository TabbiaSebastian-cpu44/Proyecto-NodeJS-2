# API REST con Express.js

## Descripción

API RESTful para gestionar productos echa con Node.js y Express.js.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Mensaje de bienvenida |
| GET | `/productos` | Obtener todos los productos |
| GET | `/productos/:id` | Obtener producto por ID |
| POST | `/productos` | Crear nuevo producto |
| PUT | `/productos/:id` | Actualizar producto |
| DELETE | `/productos/:id` | Eliminar producto |

## Ejemplo de Uso

### Obtener todos los productos
```bash
GET http://localhost:3000/productos
```

### Crear un producto
```bash
POST http://localhost:3000/productos
Content-Type: application/json

{
  "nombre": "Producto Nuevo",
  "precio": 99.99,
  "categoria": "Test",
  "stock": 10
}
```
## Autor

**Nombre:** Octavio Sebastian Tabbia  
**Curso:** Desarrollo con NodeJS  
**Módulo:** 1 - Node  
**Unidad:** 2 - Express.js


const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let productos = [
    {
        id: 1,
        nombre: 'Laptop HP',
        precio: 899.99,
        categoria: 'Tecnología',
        stock: 15
    },
    {
        id: 2,
        nombre: 'Mouse Logitech',
        precio: 25.50,
        categoria: 'Accesorios',
        stock: 50
    },
    {
        id: 3,
        nombre: 'Teclado Mecánico',
        precio: 79.99,
        categoria: 'Accesorios',
        stock: 30
    },
    {
        id: 4,
        nombre: 'Monitor Samsung 24"',
        precio: 189.99,
        categoria: 'Tecnología',
        stock: 20
    },
    {
        id: 5,
        nombre: 'Webcam HD',
        precio: 45.00,
        categoria: 'Accesorios',
        stock: 25
    }
];

app.get('/', (req, res) => {
    res.json({
        mensaje: '¡Bienvenido a mi primera API REST con Express!',
        version: '1.0.0',
        autor: 'Octavio Sebastian Tabbia',
        descripcion: 'API para gestionar productos',
        endpoints: {
            'GET /': 'Mensaje de bienvenida',
            'GET /productos': 'Obtener todos los productos',
            'GET /productos/:id': 'Obtener un producto por ID',
            'POST /productos': 'Crear un nuevo producto',
            'PUT /productos/:id': 'Actualizar un producto existente',
            'DELETE /productos/:id': 'Eliminar un producto'
        }
    });
});

app.get('/productos', (req, res) => {
    res.json({
        success: true,
        mensaje: 'Lista de productos obtenida exitosamente',
        total: productos.length,
        data: productos
    });
});

app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    
    if (producto) {
        res.json({
            success: true,
            mensaje: `Producto con ID ${id} encontrado`,
            data: producto
        });
    } else {
        res.status(404).json({
            success: false,
            mensaje: `Producto con ID ${id} no encontrado`,
            data: null
        });
    }
});

app.post('/productos', (req, res) => {
    const { nombre, precio, categoria, stock } = req.body;
    
    if (!nombre || !precio || !categoria) {
        return res.status(400).json({
            success: false,
            mensaje: 'Faltan datos requeridos: nombre, precio y categoría son obligatorios',
            data: null
        });
    }
    
    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        precio: parseFloat(precio),
        categoria,
        stock: stock || 0
    };
    
    productos.push(nuevoProducto);
    
    res.status(201).json({
        success: true,
        mensaje: 'Producto creado exitosamente',
        data: nuevoProducto
    });
});

app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, precio, categoria, stock } = req.body;
    const index = productos.findIndex(p => p.id === id);
    
    if (index !== -1) {
        productos[index] = {
            ...productos[index],
            nombre: nombre || productos[index].nombre,
            precio: precio !== undefined ? parseFloat(precio) : productos[index].precio,
            categoria: categoria || productos[index].categoria,
            stock: stock !== undefined ? parseInt(stock) : productos[index].stock
        };
        
        res.json({
            success: true,
            mensaje: `Producto con ID ${id} actualizado exitosamente`,
            data: productos[index]
        });
    } else {
        res.status(404).json({
            success: false,
            mensaje: `Producto con ID ${id} no encontrado`,
            data: null
        });
    }
});

app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);
    
    if (index !== -1) {
        const productoEliminado = productos[index];
        productos.splice(index, 1);
        
        res.json({
            success: true,
            mensaje: `Producto con ID ${id} eliminado exitosamente`,
            data: productoEliminado
        });
    } else {
        res.status(404).json({
            success: false,
            mensaje: `Producto con ID ${id} no encontrado`,
            data: null
        });
    }
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        mensaje: 'Ruta no encontrada',
        ruta: req.url
    });
});

app.listen(PORT, () => {
    console.log('\n========================================');
    console.log(' SERVIDOR EXPRESS INICIADO');
    console.log('========================================');
    console.log(` Servidor corriendo en: http://localhost:${PORT}`);
    console.log(` Total de productos: ${productos.length}`);
    console.log('========================================\n');
    console.log('Endpoints disponibles:');
    console.log(`  GET    http://localhost:${PORT}/`);
    console.log(`  GET    http://localhost:${PORT}/productos`);
    console.log(`  GET    http://localhost:${PORT}/productos/:id`);
    console.log(`  POST   http://localhost:${PORT}/productos`);
    console.log(`  PUT    http://localhost:${PORT}/productos/:id`);
    console.log(`  DELETE http://localhost:${PORT}/productos/:id`);
    console.log('\n========================================');
});
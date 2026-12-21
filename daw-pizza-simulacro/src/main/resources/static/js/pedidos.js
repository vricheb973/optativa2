/**
 * =========================================================================
 * ÚNICO ARCHIVO JS A MODIFICAR
 * Configura: endpoint, columnas de la tabla y mapeo de tus inputs.
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    new CrudManager({
        // 1. Ruta base de tu controlador Spring Boot (ej: '/api/pizzas', '/api/pedidos')
        endpoint: '/pedidos',

        // 2. Propiedades exactas del JSON que quieres mostrar en la tabla
        columnas: ['id', 'nombreCliente', 'telefono', 'direccion', 'fecha', 'total', 'metodo'],

        // (Opcional) Si el formulario tiene un <select> que viene de la API, cárgalo aquí:
        alAbrirForm: () => cargarSelect('pedido-cliente', '/clientes', c => c.nombre),

        // 3. Capturar los valores de tus <input> del HTML para enviarlos (POST / PUT)
        leerFormulario: () => ({
            clienteId: document.getElementById('pedido-cliente').value,
            metodo: document.getElementById('pedido-metodo').value,
			notas: document.getElementById('pedido-notas').value
        }),

        // 4. Cargar los valores del JSON en tus <input> al pulsar "Editar"
        rellenarFormulario: (pedido) => {
            document.getElementById('pedido-cliente').value = pedido.clienteId ?? '';
            document.getElementById('pedido-metodo').value = pedido.metodo ?? '';
            document.getElementById('pedido-notas').value = pedido.notas ?? '';
        },

        // =====================================================================
        // 5. (OPCIONAL) ENTIDAD DÉBIL / MAESTRO-DETALLE (ej. Pedido -> PizzaPedido)
        // Descomenta este bloque SOLO si esta entidad tiene ítems dependientes.
        // =====================================================================
        
        subCrud: {
            titulo: 'Pizzas del pedido',
            botonTexto: 'Pizzas',
            subRuta: 'pizzas', // Construye: /api/recurso/{id}/hijos
            columnas: ['id', 'nombre', 'cantidad', 'precioUnitario', 'precioTotal'],
            alAbrir: () => cargarSelect('pizza-pedido-pizza', '/pizzas', p => `${p.nombre} (${p.precio}€)`),
            leerFormulario: () => ({
                pizzaId: parseInt(document.getElementById('pizza-pedido-pizza').value, 10) || null,
                cantidad: parseFloat(document.getElementById('pizza-pedido-cantidad').value) || null
            }),
            rellenarFormulario: (pizzaPedido) => {
                document.getElementById('pizza-pedido-pizza').value = pizzaPedido.pizzaId ?? '';
                document.getElementById('pizza-pedido-cantidad').value = pizzaPedido.cantidad ?? '';
            }
        }
        
    });
});

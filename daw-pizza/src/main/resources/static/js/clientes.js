/**
 * =========================================================================
 * ÚNICO ARCHIVO JS A MODIFICAR
 * Configura: endpoint, columnas de la tabla y mapeo de tus inputs.
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    new CrudManager({
        // 1. Ruta base de tu controlador Spring Boot (ej: '/api/pizzas', '/api/pedidos')
        endpoint: '/clientes',

        // 2. Propiedades exactas del JSON que quieres mostrar en la tabla
        columnas: ['id', 'nombre', 'direccion', 'email', 'telefono'],

        // (Opcional) Si el formulario tiene un <select> que viene de la API, cárgalo aquí:
        // alAbrirForm: () => cargarSelect('campoSelect', '/api/otra-entidad', x => x.nombre),

        // 3. Capturar los valores de tus <input> del HTML para enviarlos (POST / PUT)
        leerFormulario: () => ({
            nombre: document.getElementById('cliente-nombre').value,
			direccion: document.getElementById('cliente-direccion').value,
			email: document.getElementById('cliente-email').value,
			telefono: document.getElementById('cliente-telefono').value
        }),

        // 4. Cargar los valores del JSON en tus <input> al pulsar "Editar"
        rellenarFormulario: (cliente) => {
			document.getElementById('cliente-nombre').value = cliente.nombre ?? '';
			document.getElementById('cliente-direccion').value = cliente.direccion ?? '';
			document.getElementById('cliente-email').value = cliente.email ?? '';
			document.getElementById('cliente-telefono').value = cliente.telefono ?? '';
        },

        // =====================================================================
        // 5. (OPCIONAL) ENTIDAD DÉBIL / MAESTRO-DETALLE (ej. Pedido -> PizzaPedido)
        // Descomenta este bloque SOLO si esta entidad tiene ítems dependientes.
        // =====================================================================
        /*
        subCrud: {
            titulo: 'Líneas del Registro',
            botonTexto: 'Ítems',
            subRuta: 'hijos', // Construye: /api/recurso/{id}/hijos
            columnas: ['id', 'nombreHijo', 'cantidad', 'precio'],
            alAbrir: () => cargarSelect('subSelect', '/api/catalogo', x => `${x.nombre} (${x.precio}€)`),
            leerFormulario: () => ({
                relacionId: parseInt(document.getElementById('subSelect').value, 10) || null,
                cantidad: parseFloat(document.getElementById('subCantidad').value) || null
            }),
            rellenarFormulario: (hijo) => {
                document.getElementById('subSelect').value = hijo.relacionId ?? '';
                document.getElementById('subCantidad').value = hijo.cantidad ?? '';
            }
        }
        */
    });
});

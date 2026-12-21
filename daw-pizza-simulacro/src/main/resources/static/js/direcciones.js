/**
 * =========================================================================
 * ÚNICO ARCHIVO JS A MODIFICAR
 * Configura: endpoint, columnas de la tabla y mapeo de tus inputs.
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    new CrudManager({
        // 1. Ruta base de tu controlador Spring Boot (ej: '/api/pizzas', '/api/pedidos')
        endpoint: '/direcciones',

        // 2. Propiedades exactas del JSON que quieres mostrar en la tabla
        columnas: ['id', 'calle', 'ciudad', 'activa'],

        // (Opcional) Si el formulario tiene un <select> que viene de la API, cárgalo aquí:
        alAbrirForm: () => cargarSelect('direccion-cliente', '/clientes', c => c.nombre),

        // 3. Capturar los valores de tus <input> del HTML para enviarlos (POST / PUT)
        leerFormulario: () => ({
			calle: document.getElementById('direccion-calle').value,
			ciudad: document.getElementById('direccion-ciudad').value,
            activa: document.getElementById('direccion-activa').checked,
            clienteId: document.getElementById('direccion-cliente').value
        }),

        // 4. Cargar los valores del JSON en tus <input> al pulsar "Editar"
        rellenarFormulario: (item) => {
            document.getElementById('campoTexto').value = item.campoTexto ?? '';
            document.getElementById('campoTextarea').value = item.campoTextarea ?? '';
            document.getElementById('campoEntero').value = item.campoEntero ?? '';
            document.getElementById('campoDecimal').value = item.campoDecimal ?? '';
            document.getElementById('campoBooleano').checked = Boolean(item.campoBooleano);
            document.getElementById('campoSelect').value = item.campoSelect ?? '';
            document.getElementById('campoFecha').value = item.campoFecha ?? '';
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

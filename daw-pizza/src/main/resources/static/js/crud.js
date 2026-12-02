/**
 * Motor CRUD genérico en Vanilla JS.
 * NO ES NECESARIO MODIFICAR ESTE ARCHIVO.
 * Soporta CRUD simple y CRUD maestro-detalle (entidad fuerte + entidad débil).
 */

/**
 * Helper para rellenar cualquier <select> desde un endpoint GET en 1 línea.
 * Ejemplo: cargarSelect('clienteId', '/api/clientes', c => `${c.nombre} (${c.telefono})`);
 */
async function cargarSelect(selectId, endpoint, formatearTexto = (item) => item.nombre) {
    const select = document.getElementById(selectId);
    if (!select) return;
    try {
        const datos = await apiCall(endpoint, { method: 'GET' });
        const primeraOpcion = select.querySelector('option[value=""]')?.outerHTML || '<option value="">Seleccione...</option>';
        select.innerHTML = primeraOpcion + datos.map(item =>
            `<option value="${item.id}">${formatearTexto(item)}</option>`
        ).join('');
    } catch (err) {
        console.error(err);
    }
}

class CrudManager {
    constructor(config) {
        this.endpoint = config.endpoint;
        this.columnas = config.columnas;
        this.leerFormulario = config.leerFormulario;
        this.rellenarFormulario = config.rellenarFormulario;
        this.limpiarFormulario = config.limpiarFormulario;
        this.alAbrirForm = config.alAbrirForm; // Callback opcional (ej. para recargar selects)

        // IDs configurables (por defecto funcionan tal cual con la plantilla base)
        this.tbody = document.getElementById(config.tbodyId || 'tabla-body');
        this.form = document.getElementById(config.formId || 'form-entidad');
        this.btnNuevo = document.getElementById(config.btnNuevoId || 'btn-nuevo');
        this.btnBuscar = document.getElementById(config.btnBuscarId || 'btn-buscar');
        this.btnReset = document.getElementById(config.btnResetId || 'btn-reset');
        this.filtroInput = document.getElementById(config.filtroInputId || 'filtro-texto');
        this.alertModalId = config.alertModalId || 'modal-alerts';
        this.modalFormTitulo = document.getElementById(config.modalFormTituloId || 'modalFormTitulo');
        this.detalleBody = document.getElementById(config.detalleBodyId || 'detalle-body');

        this.modalForm = new bootstrap.Modal(document.getElementById(config.modalFormId || 'modalForm'));
        this.modalDetalle = new bootstrap.Modal(document.getElementById(config.modalDetalleId || 'modalDetalle'));
        this.idEditando = null;

        // Configuración opcional de entidad débil (Maestro-Detalle)
        this.subCrud = config.subCrud || null;
        this.idPadreActual = null;
        this.idHijoEditando = null;

        if (this.subCrud) {
            const subModalEl = document.getElementById(this.subCrud.modalId || 'modalSubCrud');
            this.modalSubCrud = new bootstrap.Modal(subModalEl);
            this.subTbody = document.getElementById(this.subCrud.tbodyId || 'sub-tabla-body');
            this.subForm = document.getElementById(this.subCrud.formId || 'form-subentidad');
            this.subAlertId = this.subCrud.alertId || 'sub-modal-alerts';
            this.subTituloEl = document.getElementById(this.subCrud.tituloId || 'modalSubCrudTitulo');
            this.btnCancelarSubEdit = document.getElementById(this.subCrud.btnCancelarId || 'btn-sub-cancelar');
        }

        this.inicializarEventos();
        this.cargarTodos();
    }

    inicializarEventos() {
        if (this.btnNuevo) {
            this.btnNuevo.addEventListener('click', () => this.abrirCrear());
        }

        if (this.btnBuscar) {
            this.btnBuscar.addEventListener('click', () => this.buscar());
        }

        if (this.btnReset) {
            this.btnReset.addEventListener('click', () => {
                if (this.filtroInput) this.filtroInput.value = '';
                this.cargarTodos();
            });
        }

        if (this.form) {
            this.form.addEventListener('submit', (e) => this.guardar(e));
        }

        if (this.tbody) {
            this.tbody.addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-action]');
                if (!btn) return;
                const id = btn.dataset.id;
                const action = btn.dataset.action;
                if (action === 'detalle') this.abrirDetalle(id);
                if (action === 'editar') this.abrirEditar(id);
                if (action === 'eliminar') this.eliminar(id);
                if (action === 'subcrud') this.abrirSubCrud(id);
            });
        }

        if (this.subCrud && this.subForm) {
            this.subForm.addEventListener('submit', (e) => this.guardarHijo(e));

            if (this.btnCancelarSubEdit) {
                this.btnCancelarSubEdit.addEventListener('click', () => this.resetearSubForm());
            }

            if (this.subTbody) {
                this.subTbody.addEventListener('click', (e) => {
                    const btn = e.target.closest('button[data-subaction]');
                    if (!btn) return;
                    const idHijo = btn.dataset.id;
                    const action = btn.dataset.subaction;
                    if (action === 'editar') this.abrirEditarHijo(idHijo);
                    if (action === 'eliminar') this.eliminarHijo(idHijo);
                });
            }
        }
    }

    async cargarTodos(url = this.endpoint) {
        try {
            const lista = await apiCall(url, { method: 'GET' });
            this.renderizarTabla(lista);
        } catch (err) {
            console.error(err);
        }
    }

    async buscar() {
        if (!this.filtroInput) return;
        const texto = this.filtroInput.value.trim();
        if (!texto) {
            this.cargarTodos();
            return;
        }
        this.cargarTodos(`${this.endpoint}/buscar?nombre=${encodeURIComponent(texto)}`);
    }

    renderizarTabla(lista) {
        if (!this.tbody) return;
        if (!lista || lista.length === 0) {
            this.tbody.innerHTML = `<tr><td colspan="${this.columnas.length + 1}" class="text-center text-muted">No hay registros</td></tr>`;
            return;
        }

        const btnSubHtml = (id) => this.subCrud
            ? `<button type="button" class="btn btn-secondary btn-sm" data-action="subcrud" data-id="${id}">${this.subCrud.botonTexto || 'Ítems'}</button>`
            : '';

        this.tbody.innerHTML = lista.map(item => {
            const celdas = this.columnas.map(col => `<td>${this.formatearValor(item[col])}</td>`).join('');
            return `
                <tr>
                    ${celdas}
                    <td class="text-nowrap">
                        ${btnSubHtml(item.id)}
                        <button type="button" class="btn btn-info btn-sm text-white" data-action="detalle" data-id="${item.id}">Detalle</button>
                        <button type="button" class="btn btn-warning btn-sm" data-action="editar" data-id="${item.id}">Editar</button>
                        <button type="button" class="btn btn-danger btn-sm" data-action="eliminar" data-id="${item.id}">Eliminar</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    formatearValor(valor) {
        if (valor === null || valor === undefined) return '-';
        if (typeof valor === 'boolean') return valor ? 'Sí' : 'No';
        if (Array.isArray(valor)) return `${valor.length} ítem(s)`;
        return valor;
    }

    async abrirDetalle(id) {
        try {
            const item = await apiCall(`${this.endpoint}/${id}`, { method: 'GET' });
            this.detalleBody.innerHTML = Object.entries(item)
                .map(([clave, valor]) => `<p class="mb-1"><strong>${clave}:</strong> ${this.formatearValor(valor)}</p>`)
                .join('');
            this.modalDetalle.show();
        } catch (err) {
            console.error(err);
        }
    }

    async abrirCrear() {
        this.idEditando = null;
        limpiarAlertas(this.alertModalId);
        this.form.reset();
        if (this.alAbrirForm) await this.alAbrirForm();
        if (this.limpiarFormulario) this.limpiarFormulario();
        if (this.modalFormTitulo) this.modalFormTitulo.textContent = 'Nuevo Registro';
        this.modalForm.show();
    }

    async abrirEditar(id) {
        try {
            if (this.alAbrirForm) await this.alAbrirForm();
            const item = await apiCall(`${this.endpoint}/${id}`, { method: 'GET' });
            this.idEditando = id;
            limpiarAlertas(this.alertModalId);
            this.rellenarFormulario(item);
            if (this.modalFormTitulo) this.modalFormTitulo.textContent = `Editar Registro #${id}`;
            this.modalForm.show();
        } catch (err) {
            console.error(err);
        }
    }

    async guardar(event) {
        event.preventDefault();
        const payload = this.leerFormulario();

        const esEdicion = this.idEditando !== null;
        const url = esEdicion ? `${this.endpoint}/${this.idEditando}` : this.endpoint;
        const method = esEdicion ? 'PUT' : 'POST';

        try {
            await apiCall(url, { method, body: JSON.stringify(payload) }, this.alertModalId);
            this.modalForm.hide();
            this.cargarTodos();
            mostrarAlerta(esEdicion ? 'Registro actualizado' : 'Registro creado', 'success');
        } catch (err) {
            console.error(err);
        }
    }

    async eliminar(id) {
        if (!confirm(`¿Seguro que deseas eliminar el registro #${id}?`)) return;
        try {
            await apiCall(`${this.endpoint}/${id}`, { method: 'DELETE' });
            this.cargarTodos();
            mostrarAlerta('Registro eliminado', 'success');
        } catch (err) {
            console.error(err);
        }
    }

    // =========================================================================
    // MÉTODOS PARA ENTIDAD DÉBIL (MAESTRO - DETALLE)
    // =========================================================================

    subEndpoint() {
        return `${this.endpoint}/${this.idPadreActual}/${this.subCrud.subRuta}`;
    }

    async abrirSubCrud(idPadre) {
        this.idPadreActual = idPadre;
        this.resetearSubForm();
        if (this.subCrud.alAbrir) await this.subCrud.alAbrir();
        if (this.subTituloEl) {
            this.subTituloEl.textContent = `${this.subCrud.titulo || 'Ítems'} - Registro #${idPadre}`;
        }
        await this.cargarHijos();
        this.modalSubCrud.show();
    }

    async cargarHijos() {
        try {
            const hijos = await apiCall(this.subEndpoint(), { method: 'GET' }, this.subAlertId);
            this.renderizarSubTabla(hijos);
        } catch (err) {
            console.error(err);
        }
    }

    renderizarSubTabla(lista) {
        if (!this.subTbody) return;
        const cols = this.subCrud.columnas;
        if (!lista || lista.length === 0) {
            this.subTbody.innerHTML = `<tr><td colspan="${cols.length + 1}" class="text-center text-muted">Sin elementos</td></tr>`;
            return;
        }

        this.subTbody.innerHTML = lista.map(item => {
            const celdas = cols.map(col => `<td>${this.formatearValor(item[col])}</td>`).join('');
            return `
                <tr>
                    ${celdas}
                    <td class="text-nowrap">
                        <button type="button" class="btn btn-warning btn-sm" data-subaction="editar" data-id="${item.id}">Editar</button>
                        <button type="button" class="btn btn-danger btn-sm" data-subaction="eliminar" data-id="${item.id}">Eliminar</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    resetearSubForm() {
        this.idHijoEditando = null;
        limpiarAlertas(this.subAlertId);
        if (this.subForm) this.subForm.reset();
        if (this.btnCancelarSubEdit) this.btnCancelarSubEdit.classList.add('d-none');
    }

    async abrirEditarHijo(idHijo) {
        try {
            const item = await apiCall(`${this.subEndpoint()}/${idHijo}`, { method: 'GET' }, this.subAlertId);
            this.idHijoEditando = idHijo;
            limpiarAlertas(this.subAlertId);
            this.subCrud.rellenarFormulario(item);
            if (this.btnCancelarSubEdit) this.btnCancelarSubEdit.classList.remove('d-none');
        } catch (err) {
            console.error(err);
        }
    }

    async guardarHijo(event) {
        event.preventDefault();
        const payload = this.subCrud.leerFormulario();
        const esEdicion = this.idHijoEditando !== null;
        const url = esEdicion ? `${this.subEndpoint()}/${this.idHijoEditando}` : this.subEndpoint();
        const method = esEdicion ? 'PUT' : 'POST';

        try {
            await apiCall(url, { method, body: JSON.stringify(payload) }, this.subAlertId);
            this.resetearSubForm();
            await this.cargarHijos();
            await this.cargarTodos(); // Recarga el padre para actualizar totales/medias calculadas
        } catch (err) {
            console.error(err);
        }
    }

    async eliminarHijo(idHijo) {
        if (!confirm(`¿Eliminar el ítem #${idHijo}?`)) return;
        try {
            await apiCall(`${this.subEndpoint()}/${idHijo}`, { method: 'DELETE' }, this.subAlertId);
            await this.cargarHijos();
            await this.cargarTodos(); // Recarga el padre para actualizar totales/medias calculadas
        } catch (err) {
            console.error(err);
        }
    }
}

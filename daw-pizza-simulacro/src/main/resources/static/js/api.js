/**
 * Wrapper global de Fetch con manejo centralizado de errores del backend (HTTP >= 400).
 */

const API_BASE_URL = '';

function mostrarAlerta(mensaje, tipo = 'danger', contenedorId = 'global-alerts') {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) {
        alert(mensaje);
        return;
    }

    contenedor.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            <strong>${tipo === 'danger' ? 'Error:' : 'Info:'}</strong> ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
        </div>
    `;
}

function limpiarAlertas(contenedorId = 'global-alerts') {
    const contenedor = document.getElementById(contenedorId);
    if (contenedor) {
        contenedor.innerHTML = '';
    }
}

async function apiCall(endpoint, options = {}, alertContainerId = 'global-alerts') {
    limpiarAlertas(alertContainerId);

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...(options.headers || {})
        }
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (response.status === 204) {
        return null;
    }

    if (!response.ok) {
        let errorMsg = `Error HTTP ${response.status}`;
        try {
            const errorData = await response.json();
            if (errorData && errorData.message) {
                errorMsg = errorData.message;
            }
        } catch (_) {
            const rawText = await response.text();
            if (rawText) {
                errorMsg = rawText;
            }
        }

        mostrarAlerta(errorMsg, 'danger', alertContainerId);
        throw new Error(errorMsg);
    }

    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch (_) {
        return text;
    }
}

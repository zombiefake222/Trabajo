// Estado de la aplicación
// Estado de la aplicación

let vistaAgrupadaComputadoras = false; // ← Agrega esta línea
let estadoActual = 'principal';
let datosCache = {
    camaras: null,
    impresoras: null,
    empleados: null,
    computadoras: null
};

let registroEditando = null;
let tipoEditando = null;
let vistaAgrupadaCamaras = false;

// Variables globales para cache
let empleadosCache = null;
let departamentosCache = null;

// Navegación entre pantallas
function mostrarPantalla(tipo) {
    document.querySelectorAll('.pantalla-datos, #pantalla-principal').forEach(pantalla => {
        pantalla.style.display = 'none';
    });
    
    const pantalla = document.getElementById(`pantalla-${tipo}`);
    pantalla.style.display = 'block';
    estadoActual = tipo;
    
    if (!datosCache[tipo]) {
        cargarDatos(tipo);
    } else {
        mostrarDatos(tipo, datosCache[tipo]);
    }
}

function volverPrincipal() {
    document.querySelectorAll('.pantalla-datos').forEach(pantalla => {
        pantalla.style.display = 'none';
    });
    document.getElementById('pantalla-principal').style.display = 'block';
    estadoActual = 'principal';
}

// CRUD Functions
function agregarRegistro(tipo) {
    registroEditando = null;
    tipoEditando = tipo;
    abrirModalFormulario(tipo, null);
}

function editarRegistro(tipo, id) {
    const registro = datosCache[tipo].find(item => item.id == id);
    if (registro) {
        registroEditando = registro;
        tipoEditando = tipo;
        abrirModalFormulario(tipo, registro);
    }
}

function eliminarRegistro(tipo, id) {
    const registro = datosCache[tipo].find(item => item.id == id);
    if (registro) {
        registroEditando = registro;
        tipoEditando = tipo;
        
        document.getElementById('mensaje-confirmacion').textContent = 
            `¿Estás seguro de que deseas eliminar este registro?`;
        document.getElementById('modal-confirmacion').style.display = 'block';
    }
}

// Modales
async function abrirModalFormulario(tipo, registro) {
    const modal = document.getElementById('modal-formulario');
    const titulo = document.getElementById('modal-titulo');
    const campos = document.getElementById('formulario-campos');
    
    titulo.textContent = registro ? 'Editar Registro' : 'Agregar Registro';
    
    // Mostrar loading mientras se cargan los datos
    campos.innerHTML = '<p>Cargando formulario...</p>';
    modal.style.display = 'block';
    
    try {
        const camposHTML = await generarCamposFormulario(tipo, registro);
        campos.innerHTML = camposHTML;
        
        // Si es edición y tiene grabadora, asegurarse de que esté seleccionada
        if (registro && registro.Grabadora) {
            const selectGrabadora = document.getElementById('Grabadora');
            if (selectGrabadora) {
                // Verificar si la grabadora existe en las opciones
                let existe = false;
                for (let option of selectGrabadora.options) {
                    if (option.value === registro.Grabadora) {
                        option.selected = true;
                        existe = true;
                        break;
                    }
                }
                // Si no existe, agregarla como nueva opción
                if (!existe && registro.Grabadora) {
                    const newOption = new Option(registro.Grabadora, registro.Grabadora, true, true);
                    selectGrabadora.add(newOption, 0);
                }
            }
        }
    } catch (error) {
        console.error('Error generando formulario:', error);
        campos.innerHTML = '<p>Error al cargar el formulario</p>';
    }
}

function cerrarModal() {
    document.getElementById('modal-formulario').style.display = 'none';
    registroEditando = null;
    tipoEditando = null;
}

function cerrarModalConfirmacion() {
    document.getElementById('modal-confirmacion').style.display = 'none';
    registroEditando = null;
    tipoEditando = null;
}

function confirmarEliminacion() {
    if (registroEditando && tipoEditando) {
        eliminarRegistroServidor(tipoEditando, registroEditando.id);
    }
    cerrarModalConfirmacion();
}

async function cargarEmpleados() {
    if (empleadosCache) {
        return empleadosCache;
    }
    
    try {
        const response = await fetch('get_empleados_lista.php');
        if (!response.ok) {
            throw new Error('Error al cargar empleados');
        }
        const data = await response.json();
        empleadosCache = data;
        return data;
    } catch (error) {
        console.error('Error cargando empleados:', error);
        return [];
    }
}

async function cargarDepartamentos() {
    if (departamentosCache) {
        return departamentosCache;
    }
    
    try {
        const response = await fetch('get_departamentos_lista.php');
        if (!response.ok) {
            throw new Error('Error al cargar departamentos: ' + response.status);
        }
        const data = await response.json();
        console.log('Datos crudos de departamentos:', data); // ← Agrega este log
        departamentosCache = data;
        return data;
    } catch (error) {
        console.error('Error cargando departamentos:', error);
        return [];
    }
}


// Generar campos del formulario dinámicamente
// Generar campos del formulario dinámicamente (VERSIÓN CORREGIDA)
async function generarCamposFormulario(tipo, registro) {
    let campos = '';
    
    switch(tipo) {
        case 'camaras':
            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="Grabadora">Grabadora:</label>
                    <input type="text" id="Grabadora" name="Grabadora" class="form-control" value="${registro?.Grabadora || ''}">
                </div>
                <div class="form-group">
                    <label for="Etiqueta">Etiqueta:</label>
                    <input type="text" id="Etiqueta" name="Etiqueta" class="form-control" value="${registro?.Etiqueta || ''}">
                </div>
                <div class="form-group">
                    <label for="Modelo">Modelo:</label>
                    <input type="text" id="Modelo" name="Modelo" class="form-control" value="${registro?.Modelo || ''}">
                </div>
                <div class="form-group">
                    <label for="MP">Megapíxeles:</label>
                    <input type="number" id="MP" name="MP" class="form-control" value="${registro?.MP || ''}">
                </div>
                <div class="form-group">
                    <label for="CH">Canal:</label>
                    <input type="number" id="CH" name="CH" class="form-control" value="${registro?.CH || ''}">
                </div>
                <div class="form-group">
                    <label for="Tipo">Tipo:</label>
                    <select id="Tipo" name="Tipo" class="form-control">
                        <option value="Bala" ${registro?.Tipo === 'Bala' ? 'selected' : ''}>Bala</option>
                        <option value="Domo" ${registro?.Tipo === 'Domo' ? 'selected' : ''}>Domo</option>
                        <option value="Cubo" ${registro?.Tipo === 'Cubo' ? 'selected' : ''}>Cubo</option>
                        <option value="Ojo de pez" ${registro?.Tipo === 'Ojo de pez' ? 'selected' : ''}>Ojo de pez</option>
                        <option value="PTZ Mini" ${registro?.Tipo === 'PTZ Mini' ? 'selected' : ''}>PTZ Mini</option>
                    </select>
                </div>
            `;
            break;
            
        case 'empleados':
            campos = `
                <div class="form-group">
                    <label for="nombre">Nombre:</label>
                    <input type="text" id="nombre" name="nombre" class="form-control" value="${registro?.nombre || ''}" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" class="form-control" value="${registro?.email || ''}">
                </div>
                <div class="form-group">
                    <label for="telefono">Teléfono:</label>
                    <input type="text" id="telefono" name="telefono" class="form-control" value="${registro?.telefono || ''}">
                </div>
            `;
            break;
            
        case 'impresoras':
            // Cargar departamentos para el dropdown
            const departamentos = await cargarDepartamentos();
            let opcionesDepartamentos = '<option value="">-- Sin departamento --</option>';
            
            departamentos.forEach(depto => {
                const selected = registro?.departamento_id == depto.departamento_id ? 'selected' : ''; // ← CORREGIR
                opcionesDepartamentos += `<option value="${depto.departamento_id}" ${selected}>${depto.nombre_departamento}</option>`; // ← CORREGIR
            });

            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="modelo">Modelo:</label>
                    <input type="text" id="modelo" name="modelo" class="form-control" value="${registro?.modelo || ''}">
                </div>
                <div class="form-group">
                    <label for="departamento_id">Departamento:</label>
                    <select id="departamento_id" name="departamento_id" class="form-control">
                        ${opcionesDepartamentos}
                    </select>
                </div>
            `;
            break; // ← SOLO UN break aquí

            
        case 'computadoras':
            // Cargar empleados para el dropdown
            const empleados = await cargarEmpleados();
            let opcionesEmpleados = '<option value="">-- Sin asignar --</option>';
            
            empleados.forEach(empleado => {
                const selected = registro?.empleado_asignado_id == empleado.id ? 'selected' : '';
                opcionesEmpleados += `<option value="${empleado.id}" ${selected}>${empleado.nombre}</option>`;
            });
            
            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="empleado_asignado_id">Empleado Asignado:</label>
                    <select id="empleado_asignado_id" name="empleado_asignado_id" class="form-control">
                        ${opcionesEmpleados}
                    </select>
                </div>
            `;
            break;
    }
    
    return campos;
}


// Manejar envío del formulario
document.getElementById('formulario-crud').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const datos = Object.fromEntries(formData.entries());
    
    if (registroEditando) {
        actualizarRegistroServidor(tipoEditando, registroEditando.id, datos);
    } else {
        crearRegistroServidor(tipoEditando, datos);
    }
});

// Funciones para comunicación con el servidor
async function crearRegistroServidor(tipo, datos) {
    try {
        const response = await fetch(`crud_${tipo}.php?accion=crear`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            cerrarModal();
            // Recargar datos
            datosCache[tipo] = null;
            cargarDatos(tipo);
            mostrarMensaje('Registro creado exitosamente', 'success');
        } else {
            throw new Error(resultado.error);
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error al crear registro: ' + error.message, 'error');
    }
}

async function actualizarRegistroServidor(tipo, id, datos) {
    try {
        datos.id = id;
        const response = await fetch(`crud_${tipo}.php?accion=actualizar`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            cerrarModal();
            // Recargar datos
            datosCache[tipo] = null;
            cargarDatos(tipo);
            mostrarMensaje('Registro actualizado exitosamente', 'success');
        } else {
            throw new Error(resultado.error);
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error al actualizar registro: ' + error.message, 'error');
    }
}

async function eliminarRegistroServidor(tipo, id) {
    try {
        const response = await fetch(`crud_${tipo}.php?accion=eliminar`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: id })
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            // Recargar datos
            datosCache[tipo] = null;
            cargarDatos(tipo);
            mostrarMensaje('Registro eliminado exitosamente', 'success');
        } else {
            throw new Error(resultado.error);
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error al eliminar registro: ' + error.message, 'error');
    }
}

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo) {
    // Crear elemento de mensaje
    const mensajeDiv = document.createElement('div');
    mensajeDiv.textContent = mensaje;
    mensajeDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        ${tipo === 'success' ? 'background: #28a745;' : 'background: #dc3545;'}
    `;
    
    document.body.appendChild(mensajeDiv);
    
    setTimeout(() => {
        mensajeDiv.remove();
    }, 4000);
}

// Cargar datos desde el servidor
function cargarDatos(tipo) {
    const contenedor = document.getElementById(`contenido-${tipo}`);
    
    contenedor.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 3em; margin-bottom: 20px;">⏳</div>
            <p>Cargando datos...</p>
        </div>
    `;
    
    fetch(`get_${tipo}.php`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.error) {
                throw new Error(data.error);
            }
            datosCache[tipo] = data;
            mostrarDatos(tipo, data);
        })
        .catch(error => {
            console.error('Error:', error);
            contenedor.innerHTML = `
                <div style="color: red; padding: 40px; text-align: center;">
                    <div style="font-size: 3em; margin-bottom: 20px;">❌</div>
                    <h3>Error al cargar los datos</h3>
                    <p>${error.message}</p>
                </div>
            `;
        });
}

// Mostrar datos en la pantalla correspondiente
// En la función mostrarDatos, modifica el caso 'camaras':
function mostrarDatos(tipo, datos) {
    const contenedor = document.getElementById(`contenido-${tipo}`);
    
    if (!datos || datos.length === 0) {
        contenedor.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <div style="font-size: 3em; margin-bottom: 20px;">📭</div>
                <h3>No hay datos disponibles</h3>
                <button class="btn-agregar" onclick="agregarRegistro('${tipo}')">
                    ➕ Agregar Primer Registro
                </button>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    // Header con botón agregar
    html += `
        <div class="header-acciones">
            <h3 class="titulo-seccion">Lista de ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}</h3>
            <div style="display: flex; gap: 15px; align-items: center;">
                <button class="btn-agregar" onclick="agregarRegistro('${tipo}')">
                    ➕ Agregar Nueva
                </button>
                ${tipo === 'camaras' ? `
                    <button class="btn-agregar" onclick="toggleVistaCamaras()" style="background: #17a2b8;">
                        📊 Vista por Grabadora
                    </button>
                ` : ''}
                ${tipo === 'computadoras' ? `
                    <button class="btn-agregar" onclick="toggleVistaComputadoras()" style="background: #6f42c1;">
                        🖥️ Vista por Departamento
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    
    // Agregar estadísticas
    html += crearEstadisticas(tipo, datos);
    
    // Agregar tabla o vista agrupada
    if (tipo === 'camaras' && vistaAgrupadaCamaras) {
        html += crearVistaAgrupadaCamaras(datos);
    } else if (tipo === 'computadoras' && vistaAgrupadaComputadoras) {
        html += crearVistaAgrupadaComputadoras(datos);
    } else {
        html += '<div class="contenedor-tabla">';
        html += crearTabla(tipo, datos);
        html += '</div>';
    }
    
    contenedor.innerHTML = html;
}

// Función para crear la vista agrupada por departamento
function crearVistaAgrupadaComputadoras(datos) {
    // Primero necesitamos cargar los nombres de los departamentos
    // Agrupar computadoras por departamento_id
    const agrupadas = datos.reduce((acc, computadora) => {
        const departamentoId = computadora.departamento_id || 'sin-departamento';
        if (!acc[departamentoId]) {
            acc[departamentoId] = [];
        }
        acc[departamentoId].push(computadora);
        return acc;
    }, {});

    let html = '';

    // Crear acordeones para cada departamento
    Object.keys(agrupadas).forEach(departamentoId => {
        const computadorasDepartamento = agrupadas[departamentoId];
        const nombreDepartamento = computadorasDepartamento[0]?.nombre_departamento || 'Sin Departamento';
        
       // En crearVistaAgrupadaComputadoras, modifica los encabezados:
        html += `
            <div class="acordeon-departamento">
                <div class="acordeon-header" onclick="toggleAcordeonComputadora('${departamentoId}')">
                    <div class="acordeon-titulo">
                        <span class="icono-acordeon">🏢</span>
                        <strong>${nombreDepartamento}</strong>
                        <span class="contador-computadoras">${computadorasDepartamento.length} computadoras</span>
                    </div>
                    <span class="acordeon-icon">▼</span>
                </div>
                <div class="acordeon-contenido" id="acordeon-computadora-${departamentoId}">
                    <div class="tabla-mini">
                        <table class="tabla-datos">
                            <thead>
                                <tr>
                                    <th>IP</th>
                                    <th>Empleado Asignado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
        `;

        computadorasDepartamento.forEach(computadora => {
            html += `
                <tr>
                    <td><span style="font-family: monospace; font-weight: bold;">${computadora.ip}</span></td>
                    <td>${computadora.empleado_asignado || 'Sin asignar'}</td>
                    <td>
                        <div class="acciones-tabla">
                            <button class="btn-accion btn-editar" onclick="editarRegistro('computadoras', ${computadora.id})">
                                ✏️
                            </button>
                            <button class="btn-accion btn-eliminar" onclick="eliminarRegistro('computadoras', ${computadora.id})">
                                🗑️
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

        html += `
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    });

    return html;
}

// Función para toggle de acordeones de computadoras
function toggleAcordeonComputadora(departamentoId) {
    const contenido = document.getElementById(`acordeon-computadora-${departamentoId}`);
    const header = contenido.previousElementSibling;
    const icon = header.querySelector('.acordeon-icon');
    
    if (contenido.style.display === 'block') {
        contenido.style.display = 'none';
        icon.textContent = '▼';
    } else {
        contenido.style.display = 'block';
        icon.textContent = '▲';
    }
}

// Función para alternar entre vista normal y agrupada de computadoras
function toggleVistaComputadoras() {
    vistaAgrupadaComputadoras = !vistaAgrupadaComputadoras;
    if (datosCache.computadoras) {
        mostrarDatos('computadoras', datosCache.computadoras);
    }
}

// Función para alternar entre vista normal y agrupada
function toggleVistaCamaras() {
    vistaAgrupadaCamaras = !vistaAgrupadaCamaras;
    if (datosCache.camaras) {
        mostrarDatos('camaras', datosCache.camaras);
    }
}

// Función para crear la vista agrupada por grabadora
function crearVistaAgrupadaCamaras(datos) {
    // Agrupar cámaras por grabadora
    const agrupadas = datos.reduce((acc, camara) => {
        const grabadora = camara.Grabadora || 'Sin Grabadora';
        if (!acc[grabadora]) {
            acc[grabadora] = [];
        }
        acc[grabadora].push(camara);
        return acc;
    }, {});

    let html = '';

    // Crear acordeones para cada grabadora
    Object.keys(agrupadas).sort().forEach(grabadora => {
        const camarasGrabadora = agrupadas[grabadora];
        
        // En crearVistaAgrupadaCamaras, modifica los encabezados:
                html += `
                    <div class="acordeon-grabadora">
                        <div class="acordeon-header" onclick="toggleAcordeon('${grabadora}')">
                            <div class="acordeon-titulo">
                                <span class="icono-acordeon">🎥</span>
                                <strong>${grabadora}</strong>
                                <span class="contador-camaras">${camarasGrabadora.length} cámaras</span>
                            </div>
                            <span class="acordeon-icon">▼</span>
                        </div>
                        <div class="acordeon-contenido" id="acordeon-${grabadora}">
                            <div class="tabla-mini">
                                <table class="tabla-datos">
                                    <thead>
                                        <tr>
                                            <th>Canal</th>
                                            <th>IP</th>
                                            <th>Etiqueta</th>
                                            <th>Modelo</th>
                                            <th>Tipo</th>
                                            <th>MP</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                `;

        camarasGrabadora.sort((a, b) => (a.CH || 0) - (b.CH || 0)).forEach(camara => {
            html += `
                <tr>
                    <td><strong>${camara.CH || '-'}</strong></td>
                    <td><span style="font-family: monospace; font-weight: bold;">${camara.ip}</span></td>
                    <td>${camara.Etiqueta || '-'}</td>
                    <td>${camara.Modelo || '-'}</td>
                    <td>
                        <span class="badge-tipo ${camara.Tipo?.toLowerCase().replace(' ', '-') || 'desconocido'}">
                            ${camara.Tipo || '-'}
                        </span>
                    </td>
                    <td>${camara.MP ? `${camara.MP}MP` : '-'}</td>
                    <td>
                        <div class="acciones-tabla">
                            <button class="btn-accion btn-editar" onclick="editarRegistro('camaras', ${camara.id})">
                                ✏️
                            </button>
                            <button class="btn-accion btn-eliminar" onclick="eliminarRegistro('camaras', ${camara.id})">
                                🗑️
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

        html += `
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    });

    return html;
}

// Función para toggle de acordeones
function toggleAcordeon(grabadora) {
    const contenido = document.getElementById(`acordeon-${grabadora}`);
    const header = contenido.previousElementSibling;
    const icon = header.querySelector('.acordeon-icon');
    
    if (contenido.style.display === 'block') {
        contenido.style.display = 'none';
        icon.textContent = '▼';
    } else {
        contenido.style.display = 'block';
        icon.textContent = '▲';
    }
}

// Función para abrir todos los acordeones
function abrirTodosAcordeones() {
    document.querySelectorAll('.acordeon-contenido').forEach(acordeon => {
        acordeon.style.display = 'block';
        const header = acordeon.previousElementSibling;
        const icon = header.querySelector('.acordeon-icon');
        icon.textContent = '▲';
    });
}

// Función para cerrar todos los acordeones
function cerrarTodosAcordeones() {
    document.querySelectorAll('.acordeon-contenido').forEach(acordeon => {
        acordeon.style.display = 'none';
        const header = acordeon.previousElementSibling;
        const icon = header.querySelector('.acordeon-icon');
        icon.textContent = '▼';
    });
}

function crearEstadisticas(tipo, datos) {
    let estadisticas = '';
    
    switch(tipo) {
        case 'camaras':
            const grabadoras = new Set(datos.map(c => c.Grabadora)).size;
            const tipos = new Set(datos.map(c => c.Tipo)).size;
            // Quitamos el cálculo del promedio MP
            
            estadisticas = `
                <div class="estadisticas-camaras">
                    <div class="tarjeta-estadistica-camara">
                        <div class="numero">${datos.length}</div>
                        <div class="label">Total Cámaras</div>
                    </div>
                    <div class="tarjeta-estadistica-camara">
                        <div class="numero">${grabadoras}</div>
                        <div class="label">Grabadoras</div>
                    </div>
                    <div class="tarjeta-estadistica-camara">
                        <div class="numero">${tipos}</div>
                        <div class="label">Tipos Diferentes</div>
                    </div>
                    <!-- Quitamos la tarjeta del promedio MP -->
                </div>
                ${vistaAgrupadaCamaras ? `
                    <div class="vista-agrupada-controls">
                        <button class="btn-control-acordeon" onclick="abrirTodosAcordeones()">
                            📖 Abrir Todos
                        </button>
                        <button class="btn-control-acordeon" onclick="cerrarTodosAcordeones()">
                            📕 Cerrar Todos
                        </button>
                    </div>
                ` : ''}
            `;
            break;
            
        case 'empleados':
            estadisticas = `
                <div class="estadisticas">
                    <div class="tarjeta-estadistica">
                        <div class="numero">${datos.length}</div>
                        <div class="label">Total Empleados</div>
                    </div>
                    <div class="tarjeta-estadistica">
                        <div class="numero">${new Set(datos.map(e => e.departamento)).size}</div>
                        <div class="label">Departamentos</div>
                    </div>
                </div>
            `;
            break;
            
        case 'impresoras':
            estadisticas = `
                <div class="estadisticas">
                    <div class="tarjeta-estadistica">
                        <div class="numero">${datos.length}</div>
                        <div class="label">Total Impresoras</div>
                    </div>
                    <div class="tarjeta-estadistica">
                        <div class="numero">${new Set(datos.map(i => i.departamento)).size}</div>
                        <div class="label">Departamentos</div>
                    </div>
                </div>
            `;
            break;
            
        case 'computadoras':
            estadisticas = `
                <div class="estadisticas">
                    <div class="tarjeta-estadistica">
                        <div class="numero">${datos.length}</div>
                        <div class="label">Total Computadoras</div>
                    </div>
                    <div class="tarjeta-estadistica">
                        <div class="numero">${datos.filter(c => c.empleado_asignado && c.empleado_asignado !== 'Sin asignar').length}</div>
                        <div class="label">Asignadas</div>
                    </div>
                    <div class="tarjeta-estadistica">
                        <div class="numero">${new Set(datos.filter(c => c.departamento_id).map(c => c.departamento_id)).size}</div>
                        <div class="label">Departamentos</div>
                    </div>
                </div>
                ${vistaAgrupadaComputadoras ? `
                    <div class="vista-agrupada-controls">
                        <button class="btn-control-acordeon" onclick="abrirTodosAcordeonesComputadoras()">
                            📖 Abrir Todos
                        </button>
                        <button class="btn-control-acordeon" onclick="cerrarTodosAcordeonesComputadoras()">
                            📕 Cerrar Todos
                        </button>
                    </div>
                ` : ''}
            `;
            break;
            
        default:
            estadisticas = `
                <div class="estadisticas">
                    <div class="tarjeta-estadistica">
                        <div class="numero">${datos.length}</div>
                        <div class="label">Total Registros</div>
                    </div>
                </div>
            `;
    }
    
    return estadisticas;
}
// Función para abrir todos los acordeones de computadoras
function abrirTodosAcordeonesComputadoras() {
    document.querySelectorAll('.acordeon-departamento .acordeon-contenido').forEach(acordeon => {
        acordeon.style.display = 'block';
        const header = acordeon.previousElementSibling;
        const icon = header.querySelector('.acordeon-icon');
        icon.textContent = '▲';
    });
}

// Función para cerrar todos los acordeones de computadoras
function cerrarTodosAcordeonesComputadoras() {
    document.querySelectorAll('.acordeon-departamento .acordeon-contenido').forEach(acordeon => {
        acordeon.style.display = 'none';
        const header = acordeon.previousElementSibling;
        const icon = header.querySelector('.acordeon-icon');
        icon.textContent = '▼';
    });
}

function crearTabla(tipo, datos) {
    let html = '<table class="tabla-datos">';
    
    // Crear encabezados - excluir IDs y columnas técnicas
    html += '<thead><tr>';
    for (let key in datos[0]) {
        // No mostrar IDs en ninguna tabla
        if (key === 'id' || key === 'empleados_id' || key === 'departamento_id' || key === 'empleado_asignado_id') {
            continue;
        }
        // No mostrar departamento para cámaras
        if (tipo === 'camaras' && (key === 'departamento' || key === 'nombre_departamento')) {
            continue;
        }
        html += `<th>${formatearEncabezado(key)}</th>`;
    }
    html += '<th>Acciones</th>';
    html += '</tr></thead>';
    
    // Crear filas
    html += '<tbody>';
    datos.forEach(fila => {
        html += '<tr>';
        for (let key in fila) {
            // Omitir columnas ID y técnicas
            if (key === 'id' || key === 'empleados_id' || key === 'departamento_id' || key === 'empleado_asignado_id') {
                continue;
            }
            // No mostrar departamento para cámaras
            if (tipo === 'camaras' && (key === 'departamento' || key === 'nombre_departamento')) {
                continue;
            }
            
            let valor = fila[key];
            if (valor === null || valor === undefined || valor === '') {
                valor = '<span style="color: #999;">-</span>';
            }
            if (key.toLowerCase() === 'ip') {
                valor = `<span style="font-family: monospace; font-weight: bold;">${valor}</span>`;
            }
            html += `<td>${valor}</td>`;
        }
        // Botones de acción (usan el ID internamente pero no lo muestran)
        html += `
            <td>
                <div class="acciones-tabla">
                    <button class="btn-accion btn-editar" onclick="editarRegistro('${tipo}', ${fila.id})">
                        ✏️ Editar
                    </button>
                    <button class="btn-accion btn-eliminar" onclick="eliminarRegistro('${tipo}', ${fila.id})">
                        🗑️ Eliminar
                    </button>
                </div>
            </td>
        `;
        html += '</tr>';
    });
    html += '</tbody></table>';
    
    html += `<div style="margin-top: 15px; color: #666; font-size: 0.9em; text-align: right;">
                Mostrando ${datos.length} registros
            </div>`;
    
    return html;
}

// Función para verificar IP duplicada en el frontend (opcional)
async function verificarIpDuplicadaFrontend(tipo, ip, idExcluir = null) {
    try {
        const response = await fetch(`verificar_ip.php?tipo=${tipo}&ip=${ip}&excluir=${idExcluir || ''}`);
        const resultado = await response.json();
        return resultado.duplicada;
    } catch (error) {
        console.error('Error verificando IP:', error);
        return false;
    }
}

// Agrega esta función junto con las otras funciones de carga
async function cargarGrabadoras() {
    try {
        const response = await fetch('get_grabadoras_lista.php');
        if (!response.ok) {
            throw new Error('Error al cargar grabadoras');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error cargando grabadoras:', error);
        return [];
    }
}

function formatearEncabezado(texto) {
    const reemplazos = {
        'ip': 'IP',
        'mp': 'Megapíxeles',
        'ch': 'Canal',
        'id': 'ID',
        'nombre_departamento': 'Departamento',
        'empleado_asignado': 'Empleado Asignado',
        'empleado_asignado_id': 'Empleado Asignado ID' // Por si acaso, aunque lo ocultaremos
    };
    
    let formateado = texto
        .replace(/_/g, ' ')
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
    
    return reemplazos[texto.toLowerCase()] || formateado;
}

// Cerrar modales al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('modal-formulario');
    const modalConfirm = document.getElementById('modal-confirmacion');
    
    if (event.target === modal) {
        cerrarModal();
    }
    if (event.target === modalConfirm) {
        cerrarModalConfirmacion();
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de Gestión de Dispositivos con CRUD iniciado');
});





// Actualiza la función generarCamposFormulario para computadoras
async function generarCamposFormulario(tipo, registro) {
    let campos = '';
    
    switch(tipo) {
        case 'camaras':
            // Cargar grabadoras existentes y tipos
            const [grabadoras, tiposCamara] = await Promise.all([
                cargarGrabadoras(),
                Promise.resolve(['Bala', 'Domo', 'Cubo', 'Ojo de pez', 'PTZ Mini']) // Tipos predefinidos
            ]);

            let opcionesGrabadoras = '<option value="">-- Seleccionar Grabadora --</option>';
            let opcionesTipos = '';

            // Generar opciones de grabadoras
            grabadoras.forEach(grabadora => {
                const selected = registro?.Grabadora === grabadora ? 'selected' : '';
                opcionesGrabadoras += `<option value="${grabadora}" ${selected}>${grabadora}</option>`;
            });

            // Generar opciones de tipos
            tiposCamara.forEach(tipo => {
                const selected = registro?.Tipo === tipo ? 'selected' : '';
                opcionesTipos += `<option value="${tipo}" ${selected}>${tipo}</option>`;
            });

            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="Grabadora">Grabadora:</label>
                    <select id="Grabadora" name="Grabadora" class="form-control">
                        ${opcionesGrabadoras}
                        <option value="-- Nueva Grabadora --">-- Nueva Grabadora --</option>
                    </select>
                </div>
                <div class="form-group" id="nueva-grabadora-group" style="display: none;">
                    <label for="nueva_grabadora">Nueva Grabadora:</label>
                    <input type="text" id="nueva_grabadora" name="nueva_grabadora" class="form-control" placeholder="Escribe el nombre de la nueva grabadora">
                </div>
                <div class="form-group">
                    <label for="Etiqueta">Etiqueta:</label>
                    <input type="text" id="Etiqueta" name="Etiqueta" class="form-control" value="${registro?.Etiqueta || ''}">
                </div>
                <div class="form-group">
                    <label for="Modelo">Modelo:</label>
                    <input type="text" id="Modelo" name="Modelo" class="form-control" value="${registro?.Modelo || ''}">
                </div>
                <div class="form-group">
                    <label for="MP">Megapíxeles:</label>
                    <input type="number" id="MP" name="MP" class="form-control" value="${registro?.MP || ''}">
                </div>
                <div class="form-group">
                    <label for="CH">Canal:</label>
                    <input type="number" id="CH" name="CH" class="form-control" value="${registro?.CH || ''}">
                </div>
                <div class="form-group">
                    <label for="Tipo">Tipo:</label>
                    <select id="Tipo" name="Tipo" class="form-control">
                        <option value="">-- Seleccionar Tipo --</option>
                        ${opcionesTipos}
                    </select>
                </div>
            `;
    break;  
        case 'empleados':
            // Cargar departamentos para el dropdown
            const departamentos = await cargarDepartamentos();
            let opcionesDepartamentos = '<option value="">-- Sin departamento --</option>';
            
            departamentos.forEach(depto => {
                const selected = registro?.departamento_id == depto.departamento_id ? 'selected' : '';
                opcionesDepartamentos += `<option value="${depto.departamento_id}" ${selected}>${depto.nombre_departamento}</option>`;
            });

            campos = `
                <div class="form-group">
                    <label for="nombre">Nombre:</label>
                    <input type="text" id="nombre" name="nombre" class="form-control" value="${registro?.nombre || ''}" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" class="form-control" value="${registro?.email || ''}">
                </div>
                <div class="form-group">
                    <label for="telefono">Teléfono:</label>
                    <input type="text" id="telefono" name="telefono" class="form-control" value="${registro?.telefono || ''}">
                </div>
                <div class="form-group">
                    <label for="departamento_id">Departamento:</label>
                    <select id="departamento_id" name="departamento_id" class="form-control">
                        ${opcionesDepartamentos}
                    </select>
                </div>
            `;
            break;
            
        case 'impresoras':
            // Cargar departamentos para el dropdown
            const deptosImpresoras = await cargarDepartamentos();
            let opcionesDeptosImpresoras = '<option value="">-- Sin departamento --</option>';
            
            deptosImpresoras.forEach(depto => {
                const selected = registro?.departamento_id == depto.departamento_id ? 'selected' : '';
                opcionesDeptosImpresoras += `<option value="${depto.departamento_id}" ${selected}>${depto.nombre_departamento}</option>`;
            });

            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="modelo">Modelo:</label>
                    <input type="text" id="modelo" name="modelo" class="form-control" value="${registro?.modelo || ''}">
                </div>
                <div class="form-group">
                    <label for="departamento_id">Departamento:</label>
                    <select id="departamento_id" name="departamento_id" class="form-control">
                        ${opcionesDeptosImpresoras}
                    </select>
                </div>
            `;
            break;
            
        case 'computadoras':
            // Cargar empleados y departamentos para los dropdowns
            const [empleados, deptosComputadoras] = await Promise.all([
                cargarEmpleados(),
                cargarDepartamentos()
            ]);
            
            let opcionesEmpleados = '<option value="">-- Sin asignar --</option>';
            let opcionesDeptosComputadoras = '<option value="">-- Sin departamento --</option>';
            
            empleados.forEach(empleado => {
                const selected = registro?.empleado_asignado_id == empleado.id ? 'selected' : '';
                opcionesEmpleados += `<option value="${empleado.id}" ${selected}>${empleado.nombre}</option>`;
            });
            
            deptosComputadoras.forEach(depto => {
                const selected = registro?.departamento_id == depto.departamento_id ? 'selected' : '';
                opcionesDeptosComputadoras += `<option value="${depto.departamento_id}" ${selected}>${depto.nombre_departamento}</option>`;
            });
            
            campos = `
                <div class="form-group">
                    <label for="ip">IP:</label>
                    <input type="text" id="ip" name="ip" class="form-control" value="${registro?.ip || ''}" required>
                </div>
                <div class="form-group">
                    <label for="empleado_asignado_id">Empleado Asignado:</label>
                    <select id="empleado_asignado_id" name="empleado_asignado_id" class="form-control">
                        ${opcionesEmpleados}
                    </select>
                </div>
                <div class="form-group">
                    <label for="departamento_id">Departamento:</label>
                    <select id="departamento_id" name="departamento_id" class="form-control">
                        ${opcionesDeptosComputadoras}
                    </select>
                </div>
            `;
            break;
    }
    
    return campos;
}

// Actualiza la función abrirModalFormulario para hacerla async
async function abrirModalFormulario(tipo, registro) {
    const modal = document.getElementById('modal-formulario');
    const titulo = document.getElementById('modal-titulo');
    const campos = document.getElementById('formulario-campos');
    
    titulo.textContent = registro ? 'Editar Registro' : 'Agregar Registro';
    
    // Mostrar loading mientras se cargan los datos
    campos.innerHTML = '<p>Cargando formulario...</p>';
    modal.style.display = 'block';
    
    try {
        const camposHTML = await generarCamposFormulario(tipo, registro);
        campos.innerHTML = camposHTML;
    } catch (error) {
        console.error('Error generando formulario:', error);
        campos.innerHTML = '<p>Error al cargar el formulario</p>';
    }
}


// Manejar cambio en el selector de grabadoras
document.addEventListener('change', function(e) {
    if (e.target && e.target.id === 'Grabadora') {
        const nuevaGrabadoraGroup = document.getElementById('nueva-grabadora-group');
        if (e.target.value === '-- Nueva Grabadora --') {
            nuevaGrabadoraGroup.style.display = 'block';
            // Limpiar el campo de nueva grabadora
            document.getElementById('nueva_grabadora').value = '';
        } else {
            nuevaGrabadoraGroup.style.display = 'none';
            // Si selecciona una grabadora existente, limpiar el campo de nueva
            document.getElementById('nueva_grabadora').value = '';
        }
    }
});

// Modificar el manejo del envío del formulario para procesar grabadoras
document.getElementById('formulario-crud').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const datos = Object.fromEntries(formData.entries());
    
    // Procesar grabadora: si seleccionó "Nueva Grabadora", usar ese valor
    if (datos.Grabadora === '-- Nueva Grabadora --' && datos.nueva_grabadora) {
        datos.Grabadora = datos.nueva_grabadora;
    }
    
    // Eliminar el campo temporal
    delete datos.nueva_grabadora;
    
    if (registroEditando) {
        actualizarRegistroServidor(tipoEditando, registroEditando.id, datos);
    } else {
        crearRegistroServidor(tipoEditando, datos);
    }
});
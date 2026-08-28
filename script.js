document.addEventListener("DOMContentLoaded", () => {
  let coleccionUsuarios = [
    { id: 1, nombre: "Elean", apellido: "Flores", correo: "eflor@gmail.com" }
  ];
  const menuSidebar = document.getElementById("menuLateral");
  const btnToggleSidebar = document.getElementById("btnMenuDesplegable");
  const areaContenido = document.getElementById("contenedorPrincipal");
  const btnNavInicio = document.getElementById("tabInicio");
  const btnNavFormulario = document.getElementById("tabFormulario");
  btnToggleSidebar.addEventListener("click", () => {
    menuSidebar.classList.toggle("oculto");
  });
  function cargarVistaInicio() {
    areaContenido.innerHTML = "";

    const btnSaludador = document.createElement("button");
    btnSaludador.className = "btn-accion";
    btnSaludador.textContent = "Saludar";

    btnSaludador.addEventListener("click", () => {
      if (!document.getElementById("alertaBienvenida")) {
        const tarjetaAlerta = document.createElement("div");
        tarjetaAlerta.id = "alertaBienvenida";
        tarjetaAlerta.className = "saludo-card";
        tarjetaAlerta.innerHTML = `
          <span>Bienvenido al sistema administrativo</span>
          <button class="close-alert" id="btnCerrarAlerta">&times;</button>
        `;

        areaContenido.insertBefore(tarjetaAlerta, btnSaludador);
        document.getElementById("btnCerrarAlerta").addEventListener("click", () => {
          tarjetaAlerta.remove();
        });
      }
    });

    areaContenido.appendChild(btnSaludador);
  }
  function cargarVistaFormulario() {
    areaContenido.innerHTML = "";
    const contenedorModulo = document.createElement("div");
    contenedorModulo.className = "panel-formulario-container";
    const boxFormulario = document.createElement("div");
    boxFormulario.className = "card-box";
    boxFormulario.innerHTML = `
      <form id="frmNuevoUsuario">
        <div class="inputs-row">
          <input type="text" id="campoNombre" placeholder="Nombre" required />
          <input type="text" id="campoApellido" placeholder="Apellido" required />
        </div>
        <div class="input-full">
          <input type="email" id="campoCorreo" placeholder="Correo" required />
        </div>
        <div class="form-footer">
          <button type="submit" class="btn-accion">Guardar</button>
        </div>
      </form>
    `;

    const boxTabla = document.createElement("div");
    boxTabla.className = "card-box";
    boxTabla.innerHTML = `
      <table class="tabla-registros">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th style="text-align: center;">Opciones</th>
          </tr>
        </thead>
        <tbody id="cuerpoTablaUsuarios">
          <!-- Filas generadas dinámicamente -->
        </tbody>
      </table>
    `;

    contenedorModulo.appendChild(boxFormulario);
    contenedorModulo.appendChild(boxTabla);
    areaContenido.appendChild(contenedorModulo);
    renderizarFilasTabla();
    const formulario = document.getElementById("frmNuevoUsuario");
    formulario.addEventListener("submit", (e) => {
      e.preventDefault();

      const valNombre = document.getElementById("campoNombre").value.trim();
      const valApellido = document.getElementById("campoApellido").value.trim();
      const valCorreo = document.getElementById("campoCorreo").value.trim();
      const nuevoRegistro = {
        id: Date.now(),
        nombre: valNombre,
        apellido: valApellido,
        correo: valCorreo
      };
      coleccionUsuarios.push(nuevoRegistro);
      formulario.reset();
      renderizarFilasTabla();
    });
  }

  function renderizarFilasTabla() {
    const tbody = document.getElementById("cuerpoTablaUsuarios");
    if (!tbody) return;
    tbody.innerHTML = "";
    if (coleccionUsuarios.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" class="mensaje-vacio">No hay registros almacenados.</td>
        </tr>
      `;
      return;
    }

    coleccionUsuarios.forEach((usuario) => {
      const fila = document.createElement("tr");

      fila.innerHTML = `
        <td>${usuario.nombre}</td>
        <td>${usuario.apellido}</td>
        <td>${usuario.correo}</td>
        <td style="text-align: center;">
          <button class="btn-eliminar" data-id="${usuario.id}" title="Eliminar">&times;</button>
        </td>
      `;

      fila.querySelector(".btn-eliminar").addEventListener("click", function() {
        const idAEliminar = Number(this.getAttribute("data-id"));
        coleccionUsuarios = coleccionUsuarios.filter(item => item.id !== idAEliminar);
        renderizarFilasTabla();
      });
      tbody.appendChild(fila);
    });
  }

  btnNavInicio.addEventListener("click", () => {
    btnNavInicio.classList.add("active");
    btnNavFormulario.classList.remove("active");
    cargarVistaInicio();
  });

  btnNavFormulario.addEventListener("click", () => {
    btnNavFormulario.classList.add("active");
    btnNavInicio.classList.remove("active");
    cargarVistaFormulario();
  });
  cargarVistaInicio();
});
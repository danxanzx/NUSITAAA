const URL_WEB_APP = 'https://script.google.com/macros/s/AKfycby-_6j3p_1jPbN3OHjahKzkzdB0NN3CAtu7GuKfeKQ36QBsLwH_KlCLPZpFZjjUwbOz/exec';

document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('contenedor-mensajes');

    // Realizar la petición GET a la URL de Apps Script
    fetch(URL_WEB_APP)
        .then(respuesta => respuesta.json())
        .then(datos => {
            contenedor.innerHTML = ''; // Limpiar el texto de carga

            if (datos.length === 0) {
                contenedor.innerHTML = '<p style="text-align:center;">No hay mensajes disponibles.</p>';
                return;
            }

            // Recorrer cada mensaje y crear su estructura en el HTML
            datos.forEach(item => {
                const card = document.createElement('div');
                card.classList.add('mensaje-card');

                // Validar y formatear la fecha
                let fechaFormateada = item.fecha;
                const fechaObj = new Date(item.fecha);
                if (!isNaN(fechaObj.getTime())) {
                    fechaFormateada = fechaObj.toLocaleDateString('es-ES', {
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric', 
                        hour: '2-digit', 
                        minute: '2-digit'
                    });
                }

                // Insertar el contenido
                card.innerHTML = `
                    <div class="fecha">${fechaFormateada}</div>
                    <div class="texto">${item.mensaje}</div>
                `;
                
                contenedor.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error al obtener los datos:', error);
            contenedor.innerHTML = '<p style="text-align:center; color:red;">Hubo un error al cargar los mensajes.</p>';
        });
});
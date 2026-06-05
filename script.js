$(document).ready(function() {
    $('#formContacto').on('submit', function(evento) {
        // Detener el envío automático del formulario para evaluar primero
        evento.preventDefault(); 
        
        let esValido = true;
        
        // 1. Validar campo Nombre
        let nombre = $('#nombre').val().trim();
        if (nombre === "") {
            $('#nombre').addClass('is-invalid');
            esValido = false;
        } else {
            $('#nombre').removeClass('is-invalid').addClass('is-valido');
        }

        // 2. Validar campo Correo con expresión regular básica
        let correo = $('#correo').val().trim();
        let regexCorreo = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!regexCorreo.test(correo)) {
            $('#correo').addClass('is-invalid');
            esValido = false;
        } else {
            $('#correo').removeClass('is-invalid').addClass('is-valido');
        }

        // 3. Validar campo Mensaje
        let mensaje = $('#mensaje').val().trim();
        if (mensaje === "") {
            $('#mensaje').addClass('is-invalid');
            esValido = false;
        } else {
            $('#mensaje').removeClass('is-invalid').addClass('is-valido');
        }

        // Si todo está correcto, animamos la alerta de éxito con jQuery
        if (esValido) {
            $('#alerta-exito').removeClass('d-none').hide().fadeIn(500);
            
            // Limpiar los campos del formulario
            $('#formContacto')[0].reset();
            $('.form-control').removeClass('is-valido is-invalid');
            
            // Ocultar la alerta automáticamente después de 4 segundos
            setTimeout(function() {
                $('#alerta-exito').fadeOut(500, function() {
                    $(this).addClass('d-none');
                });
            }, 4000);
        }
    });

    // Quitar alertas rojas en tiempo real mientras el usuario escribe
    $('.form-control').on('input', function() {
        if ($(this).val().trim() !== "") {
            $(this).removeClass('is-invalid');
        }
    });
});
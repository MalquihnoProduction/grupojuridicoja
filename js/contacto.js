document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulario-whatsapp");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let nombre = document.getElementById("nombre").value.trim();
        let correo = document.getElementById("correo").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || correo === "" || mensaje === "") {
            swal("Error", "Por favor completa los campos obligatorios.", "error");
            return;
        }

        // Validación numérica del teléfono
        if (telefono !== "" && !/^[0-9]+$/.test(telefono)) {
            swal("Número inválido", "El campo teléfono solo puede contener números.", "error");
            return;
        }

        let numero = "573165889511";

        let texto = `*Nuevo mensaje desde el sitio web Grupo Jurídico JA*%0A%0A` +
                    `*Nombre:* ${nombre}%0A` +
                    `*Correo:* ${correo}%0A` +
                    `*Teléfono:* ${telefono}%0A` +
                    `*Mensaje:* %0A${mensaje}`;

        let url = `https://wa.me/${numero}?text=${texto}`;

        window.open(url, "_blank");

        swal("¡Mensaje Enviado!", "Serás redirigido a WhatsApp para finalizar el envío.", "success");

        form.reset();
    });
});

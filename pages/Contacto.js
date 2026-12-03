/* Envío del formulario de contacto con confirmación en ventana emergente.
 * El destino del envío se toma del atributo data-endpoint del formulario
 * (o de su action). Mientras no exista un destino real, el formulario
 * muestra un aviso y no simula un envío exitoso. */
(() => {
    const form = document.getElementById("contact-form");
    const dialog = document.getElementById("success-dialog");
    if (!form || !dialog) return;

    const submitBtn = form.querySelector(".contact-submit");
    const statusEl = document.getElementById("form-status");
    const closeBtn = document.getElementById("success-close");

    const showStatus = (message) => {
        statusEl.textContent = message;
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        showStatus("");

        if (!form.reportValidity()) return;

        const endpoint = form.dataset.endpoint || form.getAttribute("action");
        if (!endpoint || endpoint === "#") {
            showStatus("El formulario todavía no tiene un destino configurado. Escríbenos por otro medio mientras tanto.");
            return;
        }

        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });
            if (!response.ok) {
                throw new Error(`Respuesta ${response.status}`);
            }
            form.reset();
            dialog.showModal();
        } catch (error) {
            showStatus("No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("aria-busy");
        }
    });

    // Cerrar al pulsar el botón o al hacer clic fuera del contenido.
    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });

    // Devolver el foco al formulario al cerrar la ventana.
    dialog.addEventListener("close", () => submitBtn.focus());
})();

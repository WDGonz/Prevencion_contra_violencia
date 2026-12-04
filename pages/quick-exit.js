/*
 * Salida rápida
 * Lleva de inmediato a un sitio neutro. Se activa con el botón fijo
 * ".quick-exit" o pulsando la tecla Esc dos veces seguidas.
 * Usa location.replace para que la página actual no quede como entrada
 * del historial de esa pestaña. No borra el historial ya guardado.
 */
(function () {
  var EXIT_URL = "https://www.google.com/";
  var DOUBLE_PRESS_MS = 1000;
  var lastEscape = -Infinity;

  function leaveSite() {
    window.location.replace(EXIT_URL);
  }

  var button = document.querySelector(".quick-exit");
  if (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      leaveSite();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || event.repeat) {
      return;
    }

    // Esc también cierra ventanas modales: en ese caso no cuenta para la salida rápida.
    if (document.querySelector("dialog[open]")) {
      lastEscape = -Infinity;
      return;
    }

    var now = Date.now();
    if (now - lastEscape <= DOUBLE_PRESS_MS) {
      leaveSite();
    }
    lastEscape = now;
  });
})();

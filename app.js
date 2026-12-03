// Registra o cache da tela inicial para permitir abrir o app mesmo sem conexão.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.warn("Não foi possível registrar o modo offline:", error);
    });
  });
}

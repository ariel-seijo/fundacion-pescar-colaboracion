// archivo del integrante 3, edita tus datos aca
window.TARJETAS.push({
  nombre: "Franco Papini",
  rol: "Desarrollador / Frontend, Tester",
  descripcion: "Me gusta hacer el estilo de las cosas",
  avatar: "🐻"
});

// Personalización visual exclusiva para la tarjeta de Franco
window.addEventListener("load", () => {
  const elementos = document.querySelectorAll("div, article, li, section");
  elementos.forEach((el) => {
    if (el.children.length >= 2 && el.textContent.includes("Franco Papini") && !el.textContent.includes("Fabiana Teran")) {
      el.style.borderTop = "6px solid #16a34a";
      el.style.backgroundColor = "#f0fdf4";

      // Separa el rol en dos líneas
      el.querySelectorAll("*").forEach((hijo) => {
        if (hijo.children.length === 0 && hijo.textContent.includes("Desarrollador")) {
          hijo.innerHTML = "Desarrollador Frontend<br>Tester";
          hijo.style.lineHeight = "1.4";
        }
      });
    }
  });
});

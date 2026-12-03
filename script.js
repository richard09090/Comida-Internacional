// Al cargar cualquier página, revisa si el usuario había activado el modo inclusivo antes
document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("modoInclusivo") === "true") {
        document.body.classList.add("modo-inclusivo");
    }
});

function toggleModoInclusivo() {
    document.body.classList.toggle("modo-inclusivo");
    
    // Guarda la preferencia para mantenerla al cambiar de página
    const estaActivo = document.body.classList.contains("modo-inclusivo");
    localStorage.setItem("modoInclusivo", estaActivo);
}

function mostrarDatosCreador() {
    alert(
        "Creador: Richard Medina\n" +
        "Ubicación: Trujui, Buenos Aires\n" +
        "Proyecto: Mbejú Tradicional - Trabajo Práctico JS (Potrero Digital)"
    );
}
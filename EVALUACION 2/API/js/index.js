// Resuelve la promesa cuando transcurren los milisegundos indicados.
function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function iniciarCuentaAtras() {
    const cuenta = document.getElementById("cuenta");
    const estado = document.getElementById("estado");

    for (let segundos = 5; segundos > 0; segundos--) {
        cuenta.textContent = segundos;
        await timeout(1000);
    }

    cuenta.textContent = "0";
    estado.textContent = "";
    document.getElementById("notificacion").hidden = false;

    if (!("Notification" in window)) return;

    try {
        let permiso = Notification.permission;
        if (permiso === "default") permiso = await Notification.requestPermission();
        if (permiso !== "granted") return;

        const aviso = new Notification("¡Nuevo vídeo publicado!", {
            body: "Haz clic aquí para visitar la página del vídeo.",
            tag: "video-nuevo"
        });
        aviso.addEventListener("click", () => {
            window.location.href = "video.html";
            aviso.close();
        });
    } catch (error) {
        // El aviso de la página permanece visible si el sistema bloquea notificaciones.
        console.info("No se pudo mostrar la notificación del sistema.", error);
    }
}

iniciarCuentaAtras();

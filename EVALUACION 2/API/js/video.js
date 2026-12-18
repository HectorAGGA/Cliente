const video = document.getElementById("video");
const duracion = document.getElementById("duracion");
const estado = document.getElementById("estado");

video.addEventListener("click", (evento) => {
    // Deja que los botones y la barra nativa gestionen su propio clic.
    if (evento.offsetY > video.clientHeight) return;
    evento.preventDefault();

    if (video.paused) {
        const reproduccion = video.play();
        if (reproduccion) reproduccion.catch(() => {
            estado.textContent = "No se pudo reproducir el vídeo.";
        });
    } else {
        video.pause();
    }
});

video.addEventListener("contextmenu", (evento) => {
    evento.preventDefault();
    if (!Number.isFinite(video.duration)) {
        duracion.textContent = "La duración estará disponible cuando se cargue el vídeo.";
        return;
    }

    const totalSegundos = Math.floor(video.duration);
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    duracion.textContent = `Duración total: ${minutos} minuto(s) y ${segundos} segundo(s).`;
});

video.addEventListener("loadedmetadata", () => { estado.textContent = ""; });
video.addEventListener("error", () => {
    estado.textContent = "No se ha podido cargar video.mp4. Coloca el vídeo adjunto en la carpeta API con ese nombre.";
});

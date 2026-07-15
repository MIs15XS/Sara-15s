function actualizarContador() {

    const destino = new Date(INVITACION.fechaEvento);

    const ahora = new Date();

    const diferencia = destino - ahora;

    if (diferencia <= 0) return;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);

    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);

    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("days").textContent = dias;
    document.getElementById("hours").textContent = horas.toString().padStart(2,"0");
    document.getElementById("minutes").textContent = minutos.toString().padStart(2,"0");
    document.getElementById("seconds").textContent = segundos.toString().padStart(2,"0");

}

actualizarContador();

setInterval(actualizarContador,1000);
const API_KEY = "455978f6867f40923419deb1e160931c";
const RESPALDO = { lat: 31.6904, lon: -106.4245 }; // Ciudad Juárez

document.addEventListener("DOMContentLoaded", obtenerUbicacionDispositivo);

function obtenerUbicacionDispositivo() {
    if (!("geolocation" in navigator)) {
        console.error("Este navegador no soporta la API de Geolocalización.");
        usarRespaldo();
        return;
    }

    console.log("Solicitando permiso de ubicación al usuario...");

    navigator.geolocation.getCurrentPosition(
        (posicion) => {
            const { latitude, longitude, accuracy } = posicion.coords;
            console.log("Permiso de ubicación concedido.");
            console.log(`Latitud: ${latitude}`);
            console.log(`Longitud: ${longitude}`);
            console.log(`Precisión aproximada: ${accuracy.toFixed(2)} metros`);
            obtenerClima(latitude, longitude);
        },
        (error) => {
            if (error.code === error.PERMISSION_DENIED) {
                console.warn("Permiso denegado: el usuario rechazó compartir su ubicación.");
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                console.error("Ubicación no disponible.");
            } else if (error.code === error.TIMEOUT) {
                console.error("Tiempo agotado al obtener la ubicación.");
            }
            usarRespaldo();
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

function usarRespaldo() {
    console.log("Usando coordenadas de respaldo (Ciudad Juárez).");
    console.log(`Latitud: ${RESPALDO.lat}`);
    console.log(`Longitud: ${RESPALDO.lon}`);
    obtenerClima(RESPALDO.lat, RESPALDO.lon);
}

async function obtenerClima(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${API_KEY}`;
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        const datos = await respuesta.json();

        document.getElementById("clima-ciudad").textContent = datos.name;
        document.getElementById("clima-temp").textContent = `${datos.main.temp.toFixed(1)} °C`;
        document.getElementById("clima-desc").textContent = datos.weather[0].description;
        document.getElementById("clima-humedad").textContent = `Humedad: ${datos.main.humidity}%`;

        const icono = document.getElementById("clima-icono");
        icono.src = `https://openweathermap.org/img/wn/${datos.weather[0].icon}@2x.png`;
        icono.alt = datos.weather[0].description;
        icono.hidden = false;
        console.log("Clima obtenido correctamente.");
    } catch (error) {
        console.error("No se pudo obtener el clima:", error.message);
        document.getElementById("clima-ciudad").textContent = "Clima no disponible";
    }
}

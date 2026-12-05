const API_KEY = "455978f6867f40923419deb1e160931c";
const RESPALDO = { lat: 31.6904, lon: -106.4245 }; // Ciudad Juárez

document.addEventListener("DOMContentLoaded", obtenerUbicacionDispositivo);

function obtenerUbicacionDispositivo() {
    if (!("geolocation" in navigator)) {
        console.error("Este navegador no soporta la API de Geolocalización.");
        return usarRespaldo();
    }
    console.log("Solicitando permiso de ubicación al usuario...");
    navigator.geolocation.getCurrentPosition(
        (p) => {
            const { latitude, longitude, accuracy } = p.coords;
            console.log("Permiso de ubicación concedido.");
            console.log(`Latitud: ${latitude}`);
            console.log(`Longitud: ${longitude}`);
            console.log(`Precisión aproximada: ${accuracy.toFixed(2)} metros`);
            cargarTodo(latitude, longitude);
        },
        (e) => {
            if (e.code === e.PERMISSION_DENIED) console.warn("Permiso denegado: el usuario rechazó compartir su ubicación.");
            else if (e.code === e.POSITION_UNAVAILABLE) console.error("Ubicación no disponible.");
            else if (e.code === e.TIMEOUT) console.error("Tiempo agotado al obtener la ubicación.");
            usarRespaldo();
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

function usarRespaldo() {
    console.log("Usando coordenadas de respaldo (Ciudad Juárez).");
    console.log(`Latitud: ${RESPALDO.lat}`);
    console.log(`Longitud: ${RESPALDO.lon}`);
    cargarTodo(RESPALDO.lat, RESPALDO.lon);
}

function cargarTodo(lat, lon) {
    document.getElementById("clima-coords").textContent = `Coordenadas: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
    obtenerClima(lat, lon);
    obtenerPronostico(lat, lon);
}

async function obtenerClima(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${API_KEY}`;
    try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const d = await r.json();
        document.getElementById("clima-ciudad").textContent = d.name;
        document.getElementById("clima-temp").textContent = `${d.main.temp.toFixed(1)} °C`;
        document.getElementById("clima-desc").textContent = d.weather[0].description;
        document.getElementById("clima-sens").textContent = `Sensación térmica: ${d.main.feels_like.toFixed(1)} °C`;
        document.getElementById("clima-humedad").textContent = `Humedad: ${d.main.humidity}%`;
        document.getElementById("clima-viento").textContent = `Viento: ${(d.wind.speed * 3.6).toFixed(1)} km/h`;
        const i = document.getElementById("clima-icono");
        i.src = `https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`;
        i.alt = d.weather[0].description;
        i.hidden = false;
        console.log("Clima actual obtenido correctamente.");
    } catch (e) {
        console.error("No se pudo obtener el clima:", e.message);
        document.getElementById("clima-ciudad").textContent = "Clima no disponible";
    }
}

async function obtenerPronostico(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${API_KEY}`;
    try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const d = await r.json();
        const dias = {};
        d.list.forEach((x) => {
            const f = new Date(x.dt * 1000);
            const clave = f.toLocaleDateString("en-CA");
            if (!dias[clave]) dias[clave] = { fecha: f, min: x.main.temp_min, max: x.main.temp_max, item: x, dist: 99 };
            const dia = dias[clave];
            dia.min = Math.min(dia.min, x.main.temp_min);
            dia.max = Math.max(dia.max, x.main.temp_max);
            const dist = Math.abs(f.getHours() - 13);
            if (dist < dia.dist) { dia.dist = dist; dia.item = x; }
        });
        const hoy = new Date().toLocaleDateString("en-CA");
        const lista = Object.entries(dias).filter(([k]) => k !== hoy).slice(0, 4);
        const cont = document.getElementById("clima-pronostico");
        cont.innerHTML = "";
        lista.forEach(([, dia]) => {
            const nombre = dia.fecha.toLocaleDateString("es-MX", { weekday: "short", day: "numeric" });
            const div = document.createElement("div");
            div.className = "dia";
            div.innerHTML = `<strong>${nombre}</strong>
                <img src="https://openweathermap.org/img/wn/${dia.item.weather[0].icon}.png" alt="${dia.item.weather[0].description}">
                <span>${dia.max.toFixed(0)}° / ${dia.min.toFixed(0)}°</span>
                <small>${dia.item.weather[0].description}</small>`;
            cont.appendChild(div);
        });
        console.log("Pronóstico obtenido correctamente.");
    } catch (e) {
        console.error("No se pudo obtener el pronóstico:", e.message);
    }
}

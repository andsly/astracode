window.addEventListener('DOMContentLoaded', () => {
    alert("¡Bienvenida a AstraCode!");
    iniciarReloj();
    inicializarContadorCaracteres();
});

function iniciarReloj() {
    const header = document.querySelector('header') || document.body; // Evita errores si no hay etiqueta header

    let relojDiv = document.getElementById('reloj-dinamico');
    if (!relojDiv) {
        relojDiv = document.createElement('div');
        relojDiv.id = 'reloj-dinamico';
        relojDiv.style.marginTop = '0.5rem';
        relojDiv.style.fontSize = '1rem';
        relojDiv.style.color = '#ff9900';
        header.appendChild(relojDiv);
    }

    setInterval(() => {
        const ahora = new Date();
        let horas = ahora.getHours();
        let minutos = ahora.getMinutes();
        let segundos = ahora.getSeconds();

        const ampm = horas >= 12 ? 'P.M.' : 'A.M.';
        horas = horas % 12;
        horas = horas ? horas : 12;

        minutos = minutos < 10 ? '0' + minutos : minutes;
        segundos = segundos < 10 ? '0' + segundos : segundos;

        relojDiv.textContent = `Hora actual: ${horas}:${minutos}:${segundos} ${ampm}`;
    }, 1000);
}

// 2. Registro visual de cambios (Se conserva intacto)
document.addEventListener('change', (evento) => {
    if (evento.target.tagName === 'SELECT') {
        console.log(`Elegiste esta opción: ${evento.target.value}`);
    }
});

// 3. Contador Dinámico de Caracteres (Se conserva intacto)
// NOTA: Asegúrate de que tu textarea en el HTML use id="mensaje" en lugar de "descripcion" si cambiaste el id
function inicializarContadorCaracteres() {
    const descripcionInput = document.getElementById('mensaje') || document.getElementById('descripcion');
    const contadorSmall = document.getElementById('contador-caracteres');
    const maxCaracteres = 250;

    if (descripcionInput && contadorSmall) {
        descripcionInput.addEventListener('input', () => {
            const caracteresActuales = descripcionInput.value.length;
            const restantes = maxCaracteres - caracteresActuales;
            contadorSmall.textContent = `Caracteres restantes: ${restantes}`;
            
            if (restantes < 20) {
                contadorSmall.style.color = '#d9534f';
            } else {
                contadorSmall.style.color = '#666';
            }
        });
    }
}

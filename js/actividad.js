document.addEventListener('DOMContentLoaded', () => {
    console.log("¡El script del ejercicio se cargó correctamente!");

    //guardar datos
    let limiteObras = 0;
    let tiempoMsPorMB = 0;
    let costoMensualPorMB = 0;
    let obrasCargadas = []; 

    // capturar configuracion del paso 1
    const secPaso1 = document.getElementById('sec-paso1');
    const inputCantObras = document.getElementById('cant-obras');
    const inputTiempoMs = document.getElementById('tiempo-ms');
    const inputCostoMb = document.getElementById('costo-mb');
    const btnConfigurar = document.getElementById('btn-configurar');

    //capturar paso 2
    const secPaso2 = document.getElementById('sec-paso2');
    const numObraActual = document.getElementById('num-obra-actual');
    const totalObrasCarga = document.getElementById('total-obras-carga');
    const inputNombre = document.getElementById('obra-nombre');
    const inputDuracion = document.getElementById('obra-duracion');
    const inputPeso = document.getElementById('obra-peso');
    const btnCargarObra = document.getElementById('btn-cargar-obra');

    //capturar paso 3 (respuestas)
    const secResultados = document.getElementById('sec-resultados');
    const listaResultados = document.getElementById('lista-resultados');
    const btnReiniciar = document.getElementById('btn-reiniciar');

    //guardar paso 1
    btnConfigurar.addEventListener('click', () => {
        limiteObras = parseInt(inputCantObras.value);
        tiempoMsPorMB = parseFloat(inputTiempoMs.value);
        costoMensualPorMB = parseFloat(inputCostoMb.value);

        if (isNaN(limiteObras) || limiteObras <= 0 ||
            isNaN(tiempoMsPorMB) || tiempoMsPorMB < 0 ||
            isNaN(costoMensualPorMB) || costoMensualPorMB <0) {
                alert("Por favor, ingresá valores numéricos validos y mayores a cero");
                return;
            }

            toggleInputsSec1(true);
            btnConfigurar.disabled =true;

            totalObrasCarga.textContent = limiteObras;
            numObraActual.textContent = obrasCargadas.length +1;
            secPaso2.style.display = "block";
    });

    //guardar obras
    btnCargarObra.addEventListener('click', () =>{
        const nombre = inputNombre.value.trim();
        const duracion = parseFloat(inputDuracion.value);
        const peso = parseFloat(inputPeso.value);

        if (nombre === "" || isNaN(duracion) || duracion <= 0 || isNaN(peso) || peso <= 0) {
            alert("Completa todos los campos de la obra con datos validos.");
            return;
        }

        obrasCargadas.push({ nombre, duracion, peso});

        inputNombre.value = "";
        inputDuracion.value = "";
        inputPeso.value = "";

        if (obrasCargadas.length < limiteObras) {
            numObraActual.textContent = obrasCargadas.length +1;
        } else {
            btnCargarObra.disabled = true;
            toggleInputsSec2(true);
            calcularYMostrarResultados();
        }
    });

    //mostrar resultados finales
function calcularYMostrarResultados() {
        let duracionTotal = 0;
        let pesoTotalRepositorio = 0;
        let obraMayorDuracion = obrasCargadas[0];

        obrasCargadas.forEach(obra => {
            duracionTotal += obra.duracion;
            pesoTotalRepositorio += obra.peso;

            if (obra.duracion > obraMayorDuracion.duracion) {
                obraMayorDuracion = obra;
            }
        });

        const duracionPromedio = duracionTotal / obrasCargadas.length;
        const tiempoTransferenciaMayor = obraMayorDuracion.peso * tiempoMsPorMB;
        const presupuestoAnual = pesoTotalRepositorio * costoMensualPorMB * 12;

        //bloque con los resultados para el html
        listaResultados.innerHTML = `
            <p><strong>1. Duración Total:</strong> ${duracionTotal.toFixed(2)} minutos.</p>
            <p><strong>   Duración Promedio:</strong> ${duracionPromedio.toFixed(2)} minutos por obra.</p>
            <p><strong>2. Obra más larga:</strong> "${obraMayorDuracion.nombre}" (${obraMayorDuracion.duracion} min).</p>
            <p><strong>   Tiempo de transferencia para descargarla:</strong> ${tiempoTransferenciaMayor.toFixed(0)} ms (${(tiempoTransferenciaMayor/1000).toFixed(2)} segundos).</p>
            <p><strong>3. Presupuesto anual de mantenimiento (12 meses):</strong> $${presupuestoAnual.toFixed(2)}</p>
        `;

        secResultados.style.display = "block";
    }

    // REINICIAR TODO 
    btnReiniciar.addEventListener('click', () => {
        obrasCargadas = [];
        limiteObras = 0;
        tiempoMsPorMB = 0;
        costoMensualPorMB = 0;

        inputCantObras.value = "";
        inputTiempoMs.value = "";
        inputCostoMb.value = "";
        
        toggleInputsSec1(false);
        toggleInputsSec2(false);
        btnConfigurar.disabled = false;
        btnCargarObra.disabled = false;

        secPaso2.style.display = "none";
        secResultados.style.display = "none";
        listaResultados.innerHTML = "";
    });

    function toggleInputsSec1(estado) {
        inputCantObras.disabled = estado;
        inputTiempoMs.disabled = estado;
        inputCostoMb.disabled = estado;
    }

    function toggleInputsSec2(estado) {
        inputNombre.disabled = estado;
        inputDuracion.disabled = estado;
        inputPeso.disabled = estado;
    }
});
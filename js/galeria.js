const obras = [
    {
        nombre: "chalkroom",
        anio: 2017,
        img: "img/anderson-1.jpg"
    },

    {
        nombre: "heart of a dog",
        anio: 2015,
        img: "img/heartdog_.jpg"
    },

    {
        nombre: "Habeas corpus",
        anio: 2015,
        img: "img/habeas.jpg"
    }
];

const contenedorGaleria = document.getElementById('galeria-contenedor')

obras.forEach(obra => {
    contenedorGaleria.innerHTML += `
     <div class="tarjeta-obra">
         <div class="contenedor-imagen-hover">
             <img src="${obra.img}" alt="${obra.nombre}">
             <button class="btn-zoom" data-img="${obra.img}"> Ampliar </button>
         </div>
         <h3>${obra.nombre}</h3>
         <p>Año: ${obra.anio}</p>
     </div>
    `;
});

function activarZoom() {
    const modal = document.getElementById('modal-zoom');
    const imagenMaximizada = document.getElementById('imagen-maximizada');
    const btnCerrar = document.getElementById('btn-cerrar-modal');
    const botonesZoom = document.querySelectorAll('.btn-zoom');

    botonesZoom.forEach(boton => {
        boton.addEventListener('click', (e) =>{
            const rutaImagen = e.target.getAttribute ('data-img');
            imagenMaximizada.src = rutaImagen;
            modal.classList.remove('modal-oculto');
            modal.classList.add('modal-visible');
        })
    });

    btnCerrar.addEventListener('click', () =>{
        modal.classList.remove('modal-visible');
        modal.classList.add('modal-oculto');
    });

    modal.addEventListener('click', (e) =>{
        if (e.target == modal) {
            modal.classList.remove('modal-visible');
            modal.classList.add('modal-oculto');
        }
    })
}

activarZoom();
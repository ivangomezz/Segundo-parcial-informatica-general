//array con los datos de las obras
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

//captura del contenedor donde van a ir las imagenes
const contenedorGaleria = document.getElementById('galeria-contenedor')

//recorrido del array para ir generando las obras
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

//esto es para hacerle zoom a las imagenes, capas tendría que haber hecho otro script
function activarZoom() {
    const modal = document.getElementById('modal-zoom');
    const imagenMaximizada = document.getElementById('imagen-maximizada');
    const btnCerrar = document.getElementById('btn-cerrar-modal');

    const botonesZoom = document.querySelectorAll('.btn-zoom');

    //evento de click para todos los botones
    botonesZoom.forEach(boton => {
        boton.addEventListener('click', (e) =>{
            //aca se busca la ruta de la imagen que se guardó en data-img
            const rutaImagen = e.target.getAttribute ('data-img');
            imagenMaximizada.src = rutaImagen;
            modal.classList.remove('modal-oculto');
            modal.classList.add('modal-visible');
        })
    });

    //para cerrar el zoom cuando se hace click en la cruz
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
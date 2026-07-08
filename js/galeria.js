const obras = [
    {
        nombre: "foto1",
        anio: 0000,
        img: "img/anderson-1.jpg"
    },

    {
        nombre: "foto2",
        anio: 0001,
        img: "img/anderson-2.jpg"
    },

    {
        nombre: "foto3",
        anio: 0002,
        img: "img/anderson-3.jpg"
    }
];

const contenedorGaleria = document.getElementById('galeria-contenedor')

obras.forEach(obra => {
    contenedorGaleria.innerHTML += `
     <div class="tarjeta-obra">
         <img src="${obra.img}" alt="${obras.nombre}">
         <h3>${obra.nombre}</h3>
         <p>Año: ${obra.anio}</p>
     </div>
    `;
});

const btnDisenio = document.getElementById('btm-zoom');

btnDisenio.addEventListener('click', () => {
    contenedorGaleria.classList.toggle('vista-alternativa')
});
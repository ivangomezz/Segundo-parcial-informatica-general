const datosCuriosos = [
    "dato1",
    "dato2",
    "dato3",
    "dato4",
    "dato5"
];

const txtCurioso = document.getElementById('txt-curioso');
const btnCurioso = document.getElementById('btn-curioso');

btnCurioso.addEventListener('click', () => {
    const indiceAzar = Math.floor(Math.random() * datosCuriosos.length);

    txtCurioso.textContent = datosCuriosos[indiceAzar];
});

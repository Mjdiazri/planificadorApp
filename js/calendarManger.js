//Capturas DOM
const divCalendario = document.querySelector(".calendario-dias-number");

//Calculos fecha
const hoy = new Date();
const mer = new Date().getMonth() + 1;
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
console.log(mer)


//Renderizar calendario
function renderizarCalendario(mes, anio) {
    const fecha = new Date(anio, mes - 1, 1);
    const indiceDiaSemana = (fecha.getDay() + 6) % 7;
    const totalDiasMes = new Date(anio, mes, 0).getDate();
 
    //Limpiar calendario
    divCalendario.innerHTML = "";

    //Calcular dias antes
    for (let i = 0; i < indiceDiaSemana; i++){
        const divDiaVacio = document.createElement("div");
        divDiaVacio.classList.add("calendar-day", "empty");
        divCalendario.appendChild(divDiaVacio);
    }

    for (let i = 1; i <= totalDiasMes; i++){
        const divDiaFull = document.createElement("div");
        divDiaFull.classList.add("calendar-day", "full");
        divCalendario.appendChild(divDiaFull);
        divDiaFull.textContent = i;
    }    
}



renderizarCalendario(11,2026);










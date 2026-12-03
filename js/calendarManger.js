//Capturas DOM
const divCalendario = document.querySelector(".calendario-dias-number");

//Calculos fecha
const hoy = new Date();
const mesActual = new Date().getMonth() + 1;
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
const nombreMes = 

console.log("Hoy es: " + hoy);
console.log("Mes actual: " + mesActual);



//Renderizar calendario
function renderizarCalendario(mes, anio) {
    //Calculos fechas
    const primerDiaMes = new Date(anio, mes - 1, 1);
    const indiceDiaSemana = (primerDiaMes.getDay() + 6) % 7;
    const totalDiasMes = new Date(anio, mes, 0).getDate();  
    const indiceNombreMes = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const nombreMes = indiceNombreMes[mes-1];
   

    //Limpiar calendario
    divCalendario.innerHTML = "";

    //Renderizar nombre mes
    const nombreMesAnio= document.querySelector("#head-mes-anio");
    nombreMesAnio.textContent = `${nombreMes} ${anio}`;

    //Renderizar dias vacios
    for (let i = 0; i < indiceDiaSemana; i++){
        const divDiaVacio = document.createElement("div");
        divDiaVacio.classList.add("calendar-day", "empty");
        divCalendario.appendChild(divDiaVacio);
    }

    //Renderizar dias del mes
    for (let i = 1; i <= totalDiasMes; i++){
        const divDiaFull = document.createElement("div");
        divDiaFull.classList.add("calendar-day", "full");
        divCalendario.appendChild(divDiaFull);
        divDiaFull.textContent = i;
    }  
}



renderizarCalendario(11,2026);










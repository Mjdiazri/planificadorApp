//Selectores DOM
const divCalendario = document.querySelector(".calendario-dias-number");


//Calculos fecha
const hoy = new Date();
const mer = new Date().getMonth() + 1;
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
const totalDiasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();


console.log(hoy);
console.log(primerDiaMes);

function renderizarCalendario(mes, anio) {
    const fecha = new Date(anio, mes - 1, 30);
    const indiceDiaSemana = (new Date(fecha.getDate()).getDay() + 6) % 7;
    console.log(fecha.getDate());
    console.log(indiceDiaSemana);
    
    
    //Limpiar calendario
    //div.divCalendario.innerHTML = "";

    //Calcular dias antes


    

}

renderizarCalendario(11,2026);









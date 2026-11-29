//Selectores DOM
const divCalendario = document.querySelector(".calendario-dias-number");


//Calculos fecha
const hoy = new Date();
const mer = new Date().getMonth() + 1;
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
const totalDiasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();


console.log(mer);
console.log(primerDiaMes);

function renderizarCalendario() {
    div.divCalendario.innerHTML = "";
}

function definirFecha(mes, anio){
    const fecha = new Date(anio, mes - 1, 1);
    const indiceDiaSemana = (new Date().getDate() + 6) % 7;
    return { fecha: fecha, diaSemana: indiceDiaSemana };
}








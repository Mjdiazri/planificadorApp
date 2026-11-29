//Selectores DOM
const divCalendario = document.querySelector(".calendario-dias-number");


//Calculos fecha
const hoy = new Date();
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
const totalDiasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
const indiceDiaSemana = (new Date().getDate() + 6) % 7;

console.log(totalDiasMes);
console.log(primerDiaMes);

function renderizarCalendario() {

}






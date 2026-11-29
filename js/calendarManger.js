//Selectores DOM
const divCalendario = document.querySelector(".calendario-dias-number");
const diasSemana= {0 : "Domingo",1 : "Lunes", 2 : "Martes", 3 : "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado"}

//Calculos fecha
const hoy = new Date();
const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
const primerdiaSemana = primerDiaMes.getDay();
const totalDiasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();

console.log(totalDiasMes);
console.log(primerDiaMes);

function renderizarCalendario() {

}




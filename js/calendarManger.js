

//Capturas DOM
const divCalendario = document.querySelector(".calendario-dias-number");
const nombreMesAnio= document.querySelector("#head-mes-anio");
const btnPrevMes = document.querySelector("#btn-prev-mes");
const btnNextMes = document.querySelector("#btn-next-mes");

//Calculos fecha
const hoy = new Date();
let mesActual = hoy.getMonth()+1;
let anioActual = hoy.getFullYear();
const indiceNombreMes = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];


//Renderizar calendario
function renderizarCalendario(mes, anio) {
    //Calculos fechas
    const primerDiaMes = new Date(anio, mes - 1, 1);
    const indiceDiaSemana = (primerDiaMes.getDay() + 6) % 7;
    const totalDiasMes = new Date(anio, mes, 0).getDate();  
    const nombreMes = indiceNombreMes[mes-1];
   

    //Limpiar calendario
    divCalendario.innerHTML = "";

    //Renderizar nombre mes    
    nombreMesAnio.textContent = `${nombreMes} ${anio}`;

    //Renderizar dias vacios
    for (let i = 0; i < indiceDiaSemana; i++){
        const divDiaVacio = document.createElement("div");
        divDiaVacio.classList.add("calendar-day", "empty");
        divCalendario.appendChild(divDiaVacio);
    }

    //Renderizar dias del mes
    for (let i = 1; i <= totalDiasMes; i++){
         //formateo de fecha YYYY-MM-DD
        const fechaFormateada = `${anio}-${String(mes).padStart(2, '0')}-${String(i).padStart(2, '0')}`;

        //Crear elementos HTML para cada día
        const divDiaFull = document.createElement("div");
        const spanDia = document.createElement("span");
        divDiaFull.classList.add("calendar-day");

        //filtrar por fecha tareas
        const tareasDia = taskManager.filtrarPorFechaTask(fechaFormateada);

        if(tareasDia.length > 0){
            divDiaFull.classList.add("toDoTask");
        } else {
            divDiaFull.classList.add( "full");
        }

        divDiaFull.dataset.fecha = fechaFormateada;
        spanDia.classList.add("dia-numero");
        
        spanDia.textContent = i;

        divCalendario.appendChild(divDiaFull);
        divDiaFull.appendChild(spanDia);        
    }  
}

//Eventos botones

//Boton mes anterior
btnPrevMes.addEventListener("click", () =>{
    mesActual --;
    if (mesActual < 1){
        mesActual = 12;
        anioActual --;
    }
    renderizarCalendario(mesActual,anioActual);
});

//Boton mes siguiente
btnNextMes.addEventListener("click", ()=>{
    mesActual ++;
    if (mesActual > 12){
        mesActual = 1;
        anioActual ++;
    }
    renderizarCalendario(mesActual, anioActual);
});

//Evento click en dias del calendario
divCalendario.addEventListener("click", (evento) => {
    const divDia = evento.target.closest(".calendar-day");
    const diaAnterior = divCalendario.querySelector(".selected-day");

    //Quitar clase selected a otros dias
    if (diaAnterior){
        diaAnterior.classList.remove("selected-day");
    }

    //Evitar click en dias vacios
    if (!divDia || divDia.classList.contains("empty")) return;

    //Filtrar tareas
    taskManager.render(contenedorLista, taskManager.filtrarPorFechaTask(divDia.dataset.fecha));
    divDia.classList.add("selected-day");
})










renderizarCalendario(mesActual,anioActual);










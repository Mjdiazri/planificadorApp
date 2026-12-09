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
        //Instancia taskManaer
        let taskManager = new TaskManager();

         //formateo de fecha YYYY-MM-DD
        const fechaFormateada = `${anio}-${String(mes).padStart(2, '0')}-${String(i).padStart(2, '0')}`;

        if(taskManager.task.filter(t => t.Date === fechaFormateada && t.status === 'Pendiente').length > 0){
            console.log(taskManager.task.filter(t => t.Date === fechaFormateada && t.status === 'Pendiente'));
             
            const divDiaFull = document.createElement("div");
             const spanDia = document.createElement("span");

             divDiaFull.classList.add("calendar-day", "full", "todo-day");
             divDiaFull.dataset.fecha = fechaFormateada;
             spanDia.classList.add("dia-numero");

             spanDia.textContent =  i + "  <i class='fa-solid fa-circle-exclamation'></i>";

             divCalendario.appendChild(divDiaFull);
            divDiaFull.appendChild(spanDia); 
        }


        const divDiaFull = document.createElement("div");
        const spanDia = document.createElement("span");

        divDiaFull.classList.add("calendar-day", "full");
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








renderizarCalendario(mesActual,anioActual);










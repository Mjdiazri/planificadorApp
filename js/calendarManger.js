const hoy = new Date().getDate();


const div_dias = document.querySelector(".calendario-dias-number");
div_dias.innerHTML= hoy.toLocaleString('es-ES', { minimumIntegerDigits: 2, useGrouping: false });


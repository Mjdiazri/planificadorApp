//INSTANCIA CLASE
const taskManager = new TaskManager();

    //Captura de campos
    const userTitulo = document.querySelector('#inputTitle');
    const userPriorizacion = document.querySelector('#inputPriorizar');
    const userCategoria = document.querySelector('#inputCategoria');
    const userFecha = document.querySelector('#inputFecha');
    const userDescripcion = document.querySelector('#inputDescription');
    const btnSubmit = document.querySelector('#btn-submit');
    const formulario = document.querySelector('#form-tareas');
    const contenedorLista = document.querySelector('.contenedor-lista');
    const btnContenedor = document.querySelector('#btn-contenedor')
    const listaPriorizadas = document.querySelector('.lista-priorizadas')

    //Limitar fecha
    userFecha.setAttribute('min',limitarFecha());
    //Regex validacion
    const regexTexto = /^[a-z0-9ñáéíóúüÁÉÍÓÚÜ¿?¡!.,:;()'"_\s-]{5,}$/i;
    //Variables globales
    const inputs = [userTitulo, userDescripcion];
    //variables renderizar calendario
    const mesActual = new Date().getMonth() + 1;
    const anioActual = new Date().getFullYear();

//LOCALSTORAGE
taskManager.load();   
taskManager.render(contenedorLista); 
renderPriorizadas();

//FORMULARIO

    //Eventos Formulario
    formulario.addEventListener('submit', function(event){
        event.preventDefault();
        let resultadoValidacion = verificarTodo();
        alertaForm(resultadoValidacion);       
    })


//TARJETAS    

    //Eventos botones tarjetas
   contenedorLista.addEventListener('click',(evento) => {
    const btn = evento.target.closest('button');
    if(!btn) return;
    cambiarEstado(btn);
   })

   //Eventos botones lista priorizadas
    listaPriorizadas.addEventListener('click',(evento) => {
    const btn = evento.target.closest('button');
    if(!btn) return;
    cambiarEstado(btn);
   })

   //Eventos botones filtros
   btnContenedor.addEventListener('click', (evento)=>{
    const btn = evento.target.closest('button');
    if(!btn) return;
    const tipo = btn.dataset.tipo;
    taskManager.render(contenedorLista, taskManager.filtrarTask(tipo))
   })




//FUNCIONES

     //Funcion limitar fecha
    function limitarFecha(){
        let fechaHoy = new Date().toISOString().split("T")[0];
        return fechaHoy;
    }

    //Funcion validar campos
    function validarCampo(input){
        let campoValue = input.value.trim();
        return campoValue !== "" && regexTexto.test(campoValue) ? true: false;
    }

    //Funcion validar categoria 
    function validarCategoria(){
        let campoValue = userCategoria.value.trim();
        return campoValue !== "Seleccionar..." ? true : false;         
    }

    //Funcion agregar clases
    function agregarClaseOk(input){
        input.classList.add('okClass');
        input.classList.remove('errorClass');
    } 

    function agregarClaseError(input){
        input.classList.add('errorClass');
        input.classList.remove('okClass');
    }   

    //Funcion quitar clases
    function quitarClase(input){
        input.classList.remove('errorClass');
        input.classList.remove('okClass');
    }

    //Funcion verificar y agregar clases
    function verificarTodo(){
        const estados = [];

        //Verificar variables generales
        for (let i = 0; i < inputs.length; i++) {
            let estadoVariable = validarCampo(inputs[i]);
            estados.push(estadoVariable);
            if(estadoVariable){
                agregarClaseOk(inputs[i])
            } else {
                agregarClaseError(inputs[i])
            }
        }

        // Verificar Categoria
        let estadoCategoria = validarCategoria();
        estados.push(estadoCategoria);
        estadoCategoria ? agregarClaseOk(userCategoria) : agregarClaseError(userCategoria);

        return estados;
    }

    //Funcion alertas formulario
    function alertaForm(estados){
         if(estados.every(e => e === true)){
            Swal.fire({
                title: "Datos enviados!",
                icon: "success",
                draggable: true,
                iconColor: '#852cde'
            });  

            //Task y reinicio
            nuevaTask();
            reinicioForm();
            console.log(taskManager.task)

        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Por favor verifica los datos ingresados",
                iconColor: '#852cde'
            });
        }
    }

    //Funcion reiniciar Formulario
    function reinicioForm(){
        formulario.reset();
        quitarClase(userCategoria) 
        for (let i = 0; i < inputs.length; i++) {
            quitarClase(inputs[i])     
        }     
    }

    
    //Funcion crear Taskmanager y renderizar
    function nuevaTask(){

        let name = securityDatos(userTitulo.value);
        let prioritize = userPriorizacion.checked;
        let category = userCategoria.value;
        let dueDate = userFecha.value;
        let description = securityDatos(userDescripcion.value);
        let imgCategory = escogerImg(category);

        taskManager.addTask(name, prioritize, category, description, dueDate, imgCategory);
        taskManager.save();
        renderizarCalendario(mesActual,anioActual);
        taskManager.render(contenedorLista);  
        renderPriorizadas();
    }   

    //Funcion cambio estado tarjeta
    function cambiarEstado(btn){

        const tipo = btn.dataset.tipo
        //const tarjeta = btn.closest('.tarjeta-div-card');
        const elementoConID = btn.closest('[data-task-id]')
        if(!elementoConID) return;
        const idCard = Number(elementoConID.dataset.taskId);

        switch(tipo){
            case 'done':
                taskManager.actualizarTask(idCard, "Completada")
                break;
            case 'pendiente':
                taskManager.actualizarTask(idCard, "Pendiente")
                break;
            case "eliminar":
                taskManager.deleteTask(idCard);
                break;                
            default:
                return;
        }

        taskManager.save()
        renderizarCalendario(mesActual,anioActual);
        taskManager.render(contenedorLista)
        renderPriorizadas()                
    }

    //Funcion seguridad
    function securityDatos(texto) {
    if (!texto) return '';
    return texto
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    //Funcion para seleccionar imagen
    function escogerImg(categoria){
        switch(categoria){
            case 'Estudio':
                return "fa-book i-study";
            case 'Trabajo':
                return "fa-briefcase";
            case 'Familiar':
                return "fa-house-chimney-user";
            case 'Salud':
                return "fa-heart-pulse";
            case 'Entretenimiento':
                return "fa-volleyball"; 
            case 'default':
                return "fa-book i-study";                  
            
        }
    }

    //Funcion para filtrar tareas
    function renderPriorizadas(){
        const importantTask = taskManager.filtrarTask('priorizadas');
        taskManager.render(listaPriorizadas, importantTask, taskManager.createPriorTaskHtml)
    }







// seleccionamos elementos del DOM
const lista = document.querySelector('#lista');
const input = document.querySelector('#input');
const botonEnter = document.querySelector('#boton-enter');
const check = 'fa-check-circle'
const uncheck = 'fa-circle'
const lineThrough = 'line-through'
let id = 0
const LIST=[]

// creacion de la fecha 
const FECHA = new Date()
fecha.innerHTML= FECHA.toLocaleDateString('es-MX',{weekday:'long',month:'short',day:'numeric'})

// función para agregar tarea
function agregarTarea(tarea,id,realizado,eliminado) {

    if(eliminado){return}


    const li = document.createElement('li');
    li.classList.add('elemento');
    const REALIZADO = realizado ?check :uncheck
    const LINE = realizado ?lineThrough :''

    // contenido del li
    li.innerHTML = `
        <i class="far ${REALIZADO}" data="realizado" id="${id}"></i>
        <p class="text ${LINE}">${tarea}</p>
        <i class="fas fa-trash de" data="eliminado" id="${id}"></i>
    `;

    lista.appendChild(li);
}


// función de tarea realizada
function tareaRealizada(element) {
    element.classList.toggle("fa-check-circle"); // cambia el icono
    element.classList.toggle("fa-circle");       // alterna entre check y círculo

    const texto = element.parentNode.querySelector('.text');
    if (texto) {
        texto.classList.toggle("line-through"); // tachado al texto
    }
}


// funcion de tarea eliminada 
function tareaEliminada(element) {
    element.parentNode.parentNode.removeChild(element.parentNode)
} 






// evento: click en el botón
botonEnter.addEventListener('click', () => {
    const tarea = input.value.trim(); // quitamos espacios en blanco
    if (tarea !== "") {
        agregarTarea(tarea,id,false,false);
        input.value = "";
        id++
    }
});

// evento: tecla Enter en el input
input.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        const tarea = input.value.trim();
        if (tarea !== "") {
            agregarTarea(tarea,id,false,false);
            input.value = "";
            id++
        }
    }
});

lista.addEventListener('click',function(event){
    const element = event.target
    const elementData = element.attributes.data.value
    if(elementData==='realizado'){
        tareaRealizada(element)
    }
    else if (elementData==='eliminado') {
        tareaEliminada(element)
    }

})
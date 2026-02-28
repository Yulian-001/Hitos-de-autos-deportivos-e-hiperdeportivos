const menuBoton = document.querySelectorAll('.menuBoton');

menuBoton.forEach(boton => { 
    boton.onclick = function(event){
        //? quita la selección de los demás botones
        menuBoton.forEach(btn => btn.classList.remove('activo'));
        //? agrega la clase activo al botón seleccionado
        this.classList.add('activo');
        console.log(`Se selecciono: ${this.innerText}`);
    }
    
});
//? hacer que se salga de la tarjeta al seleccionar otra cosa

window.onclick = function(event){
    if(!event.target.closest('.contenedor-tarjeta') && !event.target.closest('.menuBoton')){
        const activos = document.querySelectorAll('.activo');
        activos.forEach(elemento => {
            elemento.classList.remove('activo');
        });
    }
};


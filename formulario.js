    let frutas = ["Manzana", "Pera"];

    frutas.push("Naranja");

    console.log(frutas);


    let verduras = ["Apio", "Lechuga"];

    verduras.unshift("Repollo");

    console.log(verduras);


    // Capturar elementos HTML
    const btnValidar = document.getElementById("btnValidar");
    const contenedorErrores = document.getElementById("errores");


    btnValidar.addEventListener("click", () => {

        // Limpiar contenedor de errores
        contenedorErrores.innerHTML = "";


        // Obtener valores del formulario
        const nombre = document.getElementById("nombre").value.trim();

        const correo = document.getElementById("correo").value.trim();

        const carrera = document.getElementById("carrera").value.trim();

        const semestre = document.getElementById("semestre").value;

        const promedio = document.getElementById("promedio").value;

        const fechaNacimiento = document.getElementById("fechaNacimiento").value;


        // Arreglo para almacenar errores
        let errores = [];


        // Validaciones

        if (nombre === "") {
            errores.push("Debes ingresar el nombre");
        }

        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (correo === "") {
            errores.push("Debes ingresar un correo electrónico");
        }else if(!regexCorreo.test(correo)){
            errores.push("El correo es inválido");
        }


        if (carrera === "") {
            errores.push("Debes ingresar una carrera");
        }


        if (semestre === "") {
            errores.push("Debes ingresar un semestre");
        }


        if (promedio === "") {

            errores.push("Debes ingresar un promedio");

        } else if (parseFloat(promedio) < 1 || parseFloat(promedio) > 7) {

            errores.push("El promedio debe estar entre 1.0 y 7.0");

        }


        if (fechaNacimiento === "") {

            errores.push("Debes seleccionar una fecha de nacimiento");

        }



        // Mostrar errores
        if (errores.length > 0) {

            contenedorErrores.innerHTML = `
                <ul>
                    ${errores.map(error => `<li>${error}</li>`).join("")}
                </ul>
            `;
            return;
        }

        const alumno = {
            nombre,
            correo,
            carrera,
            semestre,
            promedio,
            fechaNacimiento
        };

        //Guardar en Localstorage

        localStorage.setItem(
            "alumno",
            JSON.stringify(alumno)
        
            );
            
        window.location.href = "perfil.html"
        

});
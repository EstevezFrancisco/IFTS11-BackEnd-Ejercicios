// Ejercicio 01 – Funciones y Arrays


// 1. Crear una función que reciba dos parámetros y retorne un valor.

function sumar(num1, num2) {
    return num1 + num2
}
// console.log(sumar(1,2));



// 2. Crear una función que se llame calcularAreaCuadrado que reciba un parámetro que sea el lado del cuadrado, calcule el área y la retorne.

function calcularAreaCuadrado(ladoCuadrado) {
    return ladoCuadrado * ladoCuadrado
}
// console.log(calcularAreaCuadrado(5));



// 3. Crear una función por declaración, puede hacer lo que quieras.

function restar(num1, num2) {
    return num1 - num2
}
// console.log(restar(5, 4));



// 4. Crear una función lambda por expresión que se llame autosuma, recibe un parámetro que es un array de números y retorna la suma del total de los números (utilizar foreach para recorrer el array).

const autosuma = function (numeros) {
    let total = 0
    numeros.forEach(numero => total += numero)
    return total
}
// console.log(autosuma([1,2,3,4]));



// 5. Crear una función flecha (arrow function) que reciba un nombre, el año de nacimiento, y retorne un string que diga: "Hola -nombre- este año tenes o cumplis -numero- años".

const calcularEdad = (nombre, anioNacimiento) => {
    return `Hola ${nombre} este año tener o cumplis ${2026 - anioNacimiento} años`
}
// console.log(calcularEdad("Tito", "2000"));



// 6. Crear una función lambda que se llame inscribirAlumno, que reciba un array de alumnos y un nombre, que agregue al alumno en la ultima posición del array.

const inscribirAlumno = (alumnos, alumno) => alumnos.push(alumno)
// const alumnos = ["Tito", "Ana", "Juan"]
// console.log(alumnos);
// inscribirAlumno(alumnos, "Sofia")
// console.log(alumnos);



// 7. Crear una función que se llame buscador, que reciba un array con nombres de alumnos y un nombre a buscar, y diga si encuentra el nombre en la lista.

function buscador(alumnos, nombreABuscar) {
    if (alumnos.includes(nombreABuscar)) {
        console.log(`[ ] ${nombreABuscar} se encuentra en la lista`);
    } else {
        console.log(`[x] ${nombreABuscar} no se encuentra en la lista`);
    }
}
// const alumnos = ["Tito", "Ana", "Juan"]
// buscador(alumnos, "Juan")
// buscador(alumnos, "Sofia")



// Ejercicio 02 – Callbacks



// 1. Definir una función que se llame Calculadora, que reciba un array de números, y una callback.
//   -  Pasarle por argumento una función arrow que realice la suma de los elementos del array.
//   - Pasarle por argumento una función arrow que realice la resta de los elementos
// del array.
//   - Pasarle por argumento una función arrow que realice la multiplicación de los elementos.

const Calculadora = (numeros, callback) => callback(numeros)
// console.log(Calculadora([1,2,3,4], nums => nums.reduce((total, num) => total-num)));
// console.log(Calculadora([1,2,3,4], nums => nums.reduce((total, num) => total+num)));
// console.log(Calculadora([1,2,3,4], nums => nums.reduce((total, num) => total*num)));



// 2. Definir una función llamada agregarSiEstaEntreCeroYDiez, que reciba un número, y un array, la función debe validar si el número es mayor o igual a cero y menor o igual a 10, en caso favorable, debe agregarlo en la primera posición del array, caso contrario debe arrojar un error informando que el número es mayor o menor a lo establecido. Debe retornar el array con el resultado.

function agregarSiEstaEntreCeroYDiez(numero, numeros) {
    if (numero < 0) {
        console.log(`[x] ${numero} es menor a 0`);
    } else if (numero > 10) {
        console.log(`[x] ${numero} es mayor a 10`);
    } else {
        numeros.unshift(numero)
    }
    return numeros
}
// console.log(agregarSiEstaEntreCeroYDiez(-1, [0,0,0]));
// console.log(agregarSiEstaEntreCeroYDiez(11, [0,0,0]));
// console.log(agregarSiEstaEntreCeroYDiez(5, [0,0,0]));



// 3. Definir una función similar a la del punto 2, pero que en vez de un número reciba un array con números y valide si cada uno de los elementos cumple con la condición de estar entre cero y diez, debe retornar un array con los números que cumplan la función.

function filtrarSiEstaEntreCeroYDiez(numeros) {
    return numeros.filter(num => num >= 0 && num <= 10)
}
// const numeros1 = [-1, 0, 11, 10, 5]
// const numeros2 = filtrarSiEstaEntreCeroYDiez(numeros1)
// console.log(numeros2);



// 4. Momento de creatividad! – Definir una función que reciba tres parámetros, algo, y dos callbacks, que internamente las ejecute y realice algún procedimiento.

function aplicarDescuentos(monto, cantidadProductos, edadCliente, cbDescuentoEdad, cbDescuentoCantidad) {
    let descuentoPorcentaje = cbDescuentoEdad(edadCliente) + cbDescuentoCantidad(cantidadProductos)

    return monto - ((monto * descuentoPorcentaje) / 100)
}
const descuentoEdad = edad => edad >= 60 ? 15 : edad < 18 ? 10 : 0      // mayor a 60 tiene 15%, menor a 18 tiene 10%, sino 0%
const descuentoCantidad = cantidad => cantidad >= 15 ? 5 : 0            // 15 o más da 5%, sino 0%
// console.log(aplicarDescuentos(150, 20, 70, descuentoEdad, descuentoCantidad));
// console.log(aplicarDescuentos(150, 20, 16, descuentoEdad, descuentoCantidad));
// console.log(aplicarDescuentos(150, 5, 30, descuentoEdad, descuentoCantidad));



// 5. Realizar una función que se llame validarIngreso, que reciba una edad, y una callback. Esta función debe validar por medio de un operador ternario si puede ingresar o no (la condición es que sea mayor a 18 años). El resultado del operador ternario se debe pasar como argumento a la ejecución de la callback. (Podes elegir que hacer con la función callback que le vas a pasar por argumento a la función validarIngreso).

function validarIngreso(edad, callback) {
    // la consigna pide que sea mayor a 18, no mayor o igual
    esMayor = edad > 18 ? true : false
    callback(esMayor)
}
const imprimirValidacion = (esMayor) => {
    if (esMayor) {
        console.log("Puede ingresar");
    } else {
        console.log("No puede ingresar, es menor de edad");
    }
}
// validarIngreso(17, imprimirValidacion)
// validarIngreso(19, imprimirValidacion)



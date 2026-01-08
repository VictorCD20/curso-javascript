// IF y else
let edad = 16;
if (edad >= 18){ // cumple la condicion que sea verdadera y que sea correcta
    console.log("Eres mayor de edad")
} else if (edad >= 16){
    console.log("Es casi mayor de edad")
} else {
    console.log("eres menor de edad")
}

// Ejemplo de anidacion de else if

//primer ejemplo
const edad2 = 17
const tieneCarnet = true

if (edad >= 18) {
if (tieneCarnet) {
    console.log('Puedes conducir')
  } else {
    console.log('No puedes conducir')
  }
} else { 
    console.log('No puedes conducir')
}

//segundo ejemplo
// si es mayor de edad y tiene carnet entonces...
if (edad >= 18 && tieneCarnet) {
  console.log('Puedes conducir')
} else {
  console.log('No puedes conducir')
}

// tercer ejemplo
const Edad = 17
const TieneCarnet = true
const puedeConducir = Edad >= 18 && TieneCarnet

if (puedeConducir) {
  console.log('Puedes conducir')
} else {
  console.log('No puedes conducir')
}

// BUCLES CON WHILE
/* Estructura basica de un bucle while
while (condicion tiene que ser true) {
  // codigo a ejecutar mientras la condicion sea true
}
*/
let cuentaAtras = 10
while (cuentaAtras > 0) {
  cuentaAtras = cuentaAtras - 1
  console.log(cuentaAtras + " segundos")
}

// BREAK
let cuentaAtras2 = 10
while (cuentaAtras2 > 0) {
  cuentaAtras2 = cuentaAtras2 - 1
  if (cuentaAtras2 === 5) {
    break // sale de la condicion y termina con el bucle
  }
  console.log(cuentaAtras2 + " segundos")
} console.log ("despegue del coete")

// CONTINUE
let cuentaAtras3 = 10
while (cuentaAtras3 > 0){
  cuentaAtras3 = cuentaAtras3 - 1

  if (cuentaAtras3 % 2 === 0) {
    continue // salta a la siguiente iteración del bucle
  }
  console.log(cuentaAtras3 + " segundos")
} console.log("despegue del coete")

// BUCLES CON DO WHILE

let resultado
do {
  resultado = confirm("¿Quieres continuar en el bucle?")
} while (resultado)

// DECLARACION Y EXORESIONES
// DECLARAMOS ALGO QEU VAMOS A CREAR, FUNCION, VARIABLE, ETC..
let name = "Victor"
// ESPRESION, SENTENCIA QUE PRODUCEN UN VALOR

// FOR
/*
A diferencia de while que usa una condición para determinar si se ejecuta o no el bloque de código, for usa un contador que se incrementa en cada iteración hasta que se cumple una condición.
Importante, fíjate que for tiene tres partes separadas por ;:

    La inicialización se realiza antes de que se inicie el bucle y se utiliza para declarar variables y asignar valores iniciales.

    La condición es una expresión booleana que se evalúa antes de cada iteración del bucle. Si la expresión se evalúa como true, se ejecuta el bloque de código dentro del bucle. Si la expresión se evalúa como false, el bucle termina.

    La actualización se utiliza para actualizar el valor de la variable de control del bucle después de cada iteración. Normalmente, se incrementa o decrementa el valor de la variable de control del bucle.

*/
for (let number = 1; number <= 10; number++) {
  console.log(number)
}
// El operador ++ nos permite incrementar su valor mas , i = i + 1
for (let i = 10; i >= 0; i--) { // tambien se puede restar con el i = i - 1
  if (i === 0) {
    console.log('¡Despegue 🚀!')
  } else {
    console.log('Faltan ' + i + ' segundos')
  }
}
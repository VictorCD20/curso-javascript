// TIPOS DE DATOS EN JAVASCRIPT

// NUMEROS

X = 2;
X = 2.5;
X = Infinity;

// OPERADORES

2 + 2 // 4
4 - 2 // 2
3 * 2 // 6
2 / 2 // 1
2 % 2 // 0
3 ** 3 // 27

// CADENAS DE TEXTO
'Estás aprendiendo JavaScript'

'JavaScript te va a gustar'`Esto es una cadena de texto`

`Esto es una cadena de texto
que ocupa varias líneas. Puedes escribir
tantas líneas como quieras`

// CONTATENACION DE CADENAS DE TEXTO

"HOLA " + "MUDNO"

// BOLEANOS

/*

    ¿La luz está encendida (true) o apagada (false)?
    ¿Está lloviendo (true) o no está lloviendo (false)?
    ¿Está el usuario logueado (true) o no está logueado (false)?
*/

// OPERADORES DE COMPARACION

5 < 3 // TRUE
3 < 5 // TRUE
6 >= 6 // TRUE
4 >= 5 // FALSE

5 === 5 // ES UN VALOR IGUAL
5 !== 3 // ES UN VALOR DISTINTO

2 !== 3 //FALSE

// COMPARACIOND DE CADENAS DE TEXTO
'JavaScript' === 'JavaScript' // true
'JavaScript' === 'Java' // false
;('JavaScript' !==  'PHP' // true
 `Estoy Aprendiendo JavaScript`) ===  'Estoy Aprendiendo JavaScript' // true

// COMPARADORES BOOLEANOS
true === true // true
true === false // false
false !== false // false

// OPERADORES LOGICOS
true && true // operador logico AND  TRUE
true && false // false

true || false // operador que al menos uno es cierto true
false || true // true hay una luz encendida en casa? solo una asi qeu es true

!false // operador logico NOT invierte el valor booleano true
!true // false

// VARIABLES

let number = 4
number = 2
number = 8
number + 2 // 10
number = number + 2//

let texto; // declaracion de la variable undefined
texto = "hola mundo";

let isUserLog = true;

let numero = 10
let otroNumero = number // 10

// CONSTANTES CONST

// Las constantes no pueden ser reasignadas. const sirev pra eso, por ejemplo

const PI = 3.1416
PI = 4 // error porque ya PI ya tiene un valor asignado

// VARIABLE VAR
` Es la forma más antigua y es normal que encuentres muchos tutoriales que lo usen. Sin embargo, a día de hoy, no es recomendable usar var ya que tiene comportamientos extraños que pueden causar errores en tu código.`


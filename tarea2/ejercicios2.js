// bloque 1
// 1. Contar caracteres del nombre de un empleado
function contarCaracteresNombre(empleado) {
  let nombre = empleado["nombre"];
  let cantidadCaracteres = nombre.length;
  return `El nombre '${nombre}' tiene ${cantidadCaracteres} caracteres.`;
}

let empleado = { nombre: "Ivis", edad: 19 };
console.log(contarCaracteresNombre(empleado));

// 2. Contar apariciones de una vocal en el nombre de un producto
function contarVocalEnNombre(producto, vocal) {
  let nombre = producto["nombre"];
  let contador = 0; 

  for (let i = 0; i < nombre.length; i++) {   
    if (nombre[i].toLowerCase() === vocal.toLowerCase()) {
      contador++; 
    }
  }

  return `La vocal '${vocal}' aparece ${contador} veces en '${nombre}'.`;
}

let producto = { nombre: "Programador", precio: 100 };
let vocal = "o";
console.log(contarVocalEnNombre(producto, vocal));

// 3. Invertir el nombre de una persona

function invertirNombrePersona(persona) {
  let nombre = persona["nombre"];
  let nombreInvertido = "";

  for (let i = nombre.length - 1; i >= 0; i--) {
    nombreInvertido += nombre[i];
  }

  return `Nombre invertido: ${nombreInvertido}`;
}

let persona = { nombre: "Ivis", edad: 19 };
console.log(invertirNombrePersona(persona));

// 4. Comparar longitudes de nombres de dos empleados
function compararLongitudesNombres(empleado1, empleado2) {
  let nombre1 = empleado1["nombre"];
  let nombre2 = empleado2["nombre"];

  if (nombre1.length > nombre2.length) {
    return `El empleado con el nombre más largo es '${nombre1}' (${nombre1.length} letras).`;
  } else if (nombre2.length > nombre1.length) {
    return `El empleado con el nombre más largo es '${nombre2}' (${nombre2.length} letras).`;
  } else {
    return `Ambos empleados tienen nombres de la misma longitud (${nombre1.length} letras).`;
  }
}

let empleado1 = { nombre: "Ambar", edad: 24 };
let empleado2 = { nombre: "Alberto", edad: 22 };
console.log(compararLongitudesNombres(empleado1, empleado2));

// 5. Obtener iniciales del cargo de un empleado
function obtenerInicialesCargo(empleado) {
  let cargo = empleado["cargo"]; 
  let palabras = cargo.split(" ");
  let iniciales = "";

  for (let i = 0; i < palabras.length; i++) {
    iniciales += palabras[i][0].toUpperCase();
    if (i < palabras.length - 1) {
      iniciales += ".";
    }
  }

  return iniciales;
}

let miEmpleado = { cargo: "Director General Académico" };
console.log(obtenerInicialesCargo(miEmpleado));

// bloque 2
// 1. Contar caracteres en nombres de empleados
function contarCaracteresEmpleados() {
  const empleados = [
    {"nombre": "Ivis", "edad": 22},
    {"nombre": "Adrina", "edad": 30},
    {"nombre": "Freddy", "edad": 27}
  ];

  for (let i = 0; i < empleados.length; i++) {
    const nombre = empleados[i].nombre;
    const caracteres = nombre.length;
    console.log(nombre + " → " + caracteres + " caracteres");
  }
}
contarCaracteresEmpleados();

// 2. Contar vocales en nombres de empleados
function contarVocalesEnEmpleados() {
  const empleados = [
    { nombre: "Andrea" },
    { nombre: "Marcos" },
    { nombre: "Lucía" }
  ];
  const vocal = "a";

  for (let i = 0; i < empleados.length; i++) {
    const nombre = empleados[i].nombre;
    let contador = 0;

    for (let j = 0; j < nombre.length; j++) {
      if (nombre[j].toLowerCase() === vocal.toLowerCase()) {
        contador++;
      }
    }

    const veces = contador === 1 ? "vez" : "veces";
    console.log(`${nombre} → ${contador} ${veces} '${vocal}'`);
  }
}
contarVocalesEnEmpleados();

// 3. Invertir los nombres de empleados
function invertirNombresEmpleados() {
  const empleados = [
    { nombre: "Luis" },
    { nombre: "Carmen" },
    { nombre: "Pedro" }
  ];

  for (let i = 0; i < empleados.length; i++) {
    const nombre = empleados[i].nombre;
    let nombreInvertido = "";
    
    for (let j = nombre.length - 1; j >= 0; j--) {
      nombreInvertido += nombre[j];
    }
    
    console.log(`${nombre} → ${nombreInvertido}`);
  }
}
invertirNombresEmpleados();

// 4. Comparar longitudes de ciudades de residencia
function compararLongitudesCiudades() {
  const empleados = [
    { nombre: "Carlos", ciudad: "Milagro" },
    { nombre: "Andrea", ciudad: "Guayaquil" },
    { nombre: "José", ciudad: "Quito" }
  ];

  let ciudadMasLarga = empleados[0].ciudad;

  for (let i = 1; i < empleados.length; i++) {
    if (empleados[i].ciudad.length > ciudadMasLarga.length) {
      ciudadMasLarga = empleados[i].ciudad;
    }
  }

  console.log(`La ciudad con más letras es '${ciudadMasLarga}' (${ciudadMasLarga.length} letras).`);
}
compararLongitudesCiudades();

// 5. Obtener iniciales de cargos de empleados
function obtenerInicialesCargos() {
  const empleados = [
    { cargo: "Director General Académico" },
    { cargo: "Jefe de Laboratorio" },
    { cargo: "Asistente Administrativo" }
  ];

  for (let i = 0; i < empleados.length; i++) {
    const cargo = empleados[i].cargo;
    let iniciales = "";
    let palabraActual = "";

    for (let j = 0; j < cargo.length; j++) {
      if (cargo[j] === " ") {
        if (palabraActual.length > 0) {
          iniciales += palabraActual[0].toUpperCase() + ".";
          palabraActual = "";
        }
      } else {
        palabraActual += cargo[j];
      }
    }
    
    if (palabraActual.length > 0) {
      iniciales += palabraActual[0].toUpperCase() + ".";
    }

    console.log(cargo + " → " + iniciales);
  }
}
obtenerInicialesCargos();

// Bloque 3: Ejercicios numéricos aplicados a objetos

// 1. Promedio de calificaciones mayores a 70
function promedioCalificacionesAltas() {
    const empleados = [
        {"nombre": "Ivis", "nota": 85},
        {"nombre": "Carlos", "nota": 65},
        {"nombre": "María", "nota": 92},
        {"nombre": "Roberto", "nota": 48},
        {"nombre": "Ana", "nota": 78}
    ];
    
    let suma = 0;
    let contador = 0;
    
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].nota >= 70) {
            suma += empleados[i].nota;
            contador++;
        }
    }
    
    const promedio = contador > 0 ? (suma / contador).toFixed(2) : 0;
    console.log(`Promedio de notas ≥ 70: ${promedio}`);
}
promedioCalificacionesAltas();

// 2. Contar empleados con edad negativa o inválida
function contarEdadesInvalidas() {
    const empleados = [
        {"nombre": "Ivis", "edad": 22},
        {"nombre": "Pedro", "edad": -8},
        {"nombre": "Laura", "edad": 0},
        {"nombre": "Miguel", "edad": 30},
        {"nombre": "Sofía", "edad": -1}
    ];
    
    let contador = 0;
    
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].edad <= 0) {
            contador++;
        }
    }
    
    console.log(`Cantidad de edades inválidas: ${contador}`);
}
contarEdadesInvalidas();

// 3. Promedio de edad: mayores vs menores de edad
function promediosEdades() {
    const empleados = [
        {"nombre": "Ivis", "edad": 17},
        {"nombre": "Daniel", "edad": 25},
        {"nombre": "Carmen", "edad": 32},
        {"nombre": "Javier", "edad": 16},
        {"nombre": "Elena", "edad": 19}
    ];
    
    let sumaMayores = 0;
    let contadorMayores = 0;
    let sumaMenores = 0;
    let contadorMenores = 0;
    
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].edad >= 18) {
            sumaMayores += empleados[i].edad;
            contadorMayores++;
        } else {
            sumaMenores += empleados[i].edad;
            contadorMenores++;
        }
    }
    
    const promedioMayores = contadorMayores > 0 ? (sumaMayores / contadorMayores).toFixed(2) : 0;
    const promedioMenores = contadorMenores > 0 ? (sumaMenores / contadorMenores).toFixed(2) : 0;
    
    console.log(`Promedio de mayores: ${promedioMayores}`);
    console.log(`Promedio de menores: ${promedioMenores}`);
}
promediosEdades();

// 4. Mostrar la tabla de multiplicar del salario
function tablaMultiplicarSalario() {
    const empleado = {"nombre": "Ivis", "salario": 350};
    
    console.log(`Tabla del salario (${empleado.salario}):`);
    
    let resultado = "";
    for (let i = 1; i <= 10; i++) {
        resultado += (empleado.salario * i);
        if (i < 10) {
            resultado += ", ";
        }
    }
    
    console.log(resultado);
}
tablaMultiplicarSalario();

// 5. Promedio de salarios pares e impares
function promediosSalariosParesImpares() {
    const empleados = [
        {"nombre": "Ivis", "salario": 480},
        {"nombre": "Ricardo", "salario": 550},
        {"nombre": "Patricia", "salario": 720},
        {"nombre": "Fernando", "salario": 615},
        {"nombre": "Gabriela", "salario": 800}
    ];
    
    let sumaPares = 0;
    let contadorPares = 0;
    let sumaImpares = 0;
    let contadorImpares = 0;
    
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].salario % 2 === 0) {
            sumaPares += empleados[i].salario;
            contadorPares++;
        } else {
            sumaImpares += empleados[i].salario;
            contadorImpares++;
        }
    }
    
    const promedioPares = contadorPares > 0 ? (sumaPares / contadorPares).toFixed(1) : 0;
    const promedioImpares = contadorImpares > 0 ? (sumaImpares / contadorImpares).toFixed(1) : 0;
    
    console.log(`Promedio de salarios pares: ${promedioPares}`);
    console.log(`Promedio de salarios impares: ${promedioImpares}`);
}
promediosSalariosParesImpares();
// 1. Contar palabras
function contarPalabras(texto) {
    let cont = 0;
    let dentro = false;
    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];
        if (c !== ' ' && c !== '\n' && c !== '\t') {
            if (!dentro) {
                cont++;
                dentro = true;
            }
        } else {
            dentro = false;
        }
    }
    return cont;
}

// 2. Contar signos
function contarSignos(texto){
    let signos = ".,;:!?¿¡\"";
    let cont = 0;

    for(let i = 0; i < texto.length; i++){
        for(let j = 0; j < signos.length; j++){
            if(texto[i] == signos[j]) cont++;
        }
    }
    return cont;
}

// 3. Contar vocales
function contarVocales(texto){
    let vocales = "aeiouAEIOU";
    let cont = 0;

    for(let i = 0; i < texto.length; i++){
        for(let j = 0; j < vocales.length; j++){
            if(texto[i] == vocales[j]) cont++;
        }
    }

    return cont;
}

// 4. Contar consonantes
function contarConsonantes(texto){
    let vocales = "aeiouAEIOU";
    let letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let cont = 0;

    for(let i = 0; i < texto.length; i++){
        let c = texto[i];
        let esLetra = false;
        let esVocal = false;

        for(let j = 0; j < letras.length; j++){
            if(c == letras[j]) esLetra = true;
        }

        if(esLetra){
            for(let j = 0; j < vocales.length; j++){
                if(c == vocales[j]) esVocal = true;
            }
            if(!esVocal) cont++;
        }
    }

    return cont;
}

// 5. Contar dígitos
function contarDigitos(texto){
    let dig = "0123456789";
    let cont = 0;

    for(let i = 0; i < texto.length; i++){
        for(let j = 0; j < dig.length; j++){
            if(texto[i] == dig[j]) cont++;
        }
    }
    return cont;
}

// 6. Palabras con mayúscula
function palabrasMayuscula(texto) {
    let cont = 0;
    let inicioPalabra = true;
    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];
        if (inicioPalabra && c >= 'A' && c <= 'Z') {
            cont++;
            inicioPalabra = false;
        } else if (c === ' ' || c === '\n' || c === '\t') {
            inicioPalabra = true;
        } else {
            inicioPalabra = false;
        }
    }
    return cont;
}

// 7. Palabras con minúscula

function palabrasMinuscula(texto) {
    let cont = 0;
    let inicioPalabra = true;
    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];
        if (inicioPalabra && c >= 'a' && c <= 'z') {
            cont++;
            inicioPalabra = false;
        } else if (c === ' ' || c === '\n' || c === '\t') {
            inicioPalabra = true;
        } else {
            inicioPalabra = false;
        }
    }
    return cont;
}

// 8. Contar párrafos
function contarParrafos(texto) {
    if (texto.length === 0) return 1;
    let cont = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === '\n') cont++;
    }
    return cont;
}

// 9. Invertir texto
function invertirTexto(texto){
    let inv = "";
    for(let i = texto.length - 1; i >= 0; i--){
        inv += texto[i];
    }
    return inv;
}

// 10. Contar caracteres totales
function contarCaracteres(texto){ return texto.length; }

// 11. Buscar palabra
function buscarPalabra(texto, palabra){
    let temp = "";

    for(let i = 0; i < texto.length; i++){
        let c = texto[i];
        if(c != " " && c != " "){
            temp += c;
        } else {
            if(temp == palabra) return true;
            temp = "";
        }
    }

    if(temp == palabra) return true;
    return false;
}

// 12. Contar carácter específico
function contarCaracter(texto, caracter){
    let cont = 0;
    for(let i = 0; i < texto.length; i++){
        if(texto[i] == caracter) cont++;
    }
    return cont;
}

// 13. Posiciones pares
function caracteresPares(texto){
    let cont = 0;
    for(let i = 0; i < texto.length; i++){
        if(i % 2 == 0) cont++;
    }
    return cont;
}

// 14. Posiciones impares
function caracteresImpares(texto){
    let cont = 0;
    for(let i = 0; i < texto.length; i++){
        if(i % 2 != 0) cont++;
    }
    return cont;
}

// 15. Agregar inicio / final
function agregarInicio(texto, frag){ return frag + " " + texto; }
function agregarFinal(texto, frag){ return texto + " " + frag; }

// Conexión con la página 
const txt = document.getElementById("txt");
const stats = document.getElementById("stats");
const btn = document.getElementById("mostrar");
const botones = document.querySelectorAll('.botones button');

// Asignar botones
if(botones.length >= 8){
    botones[0].addEventListener('click', () => envolverTexto('**')); 
    botones[1].addEventListener('click', () => envolverTexto('_'));
    botones[2].addEventListener('click', () => envolverTexto('~~'));
    botones[3].addEventListener('click', () => txt.style.fontSize = (parseInt(txt.style.fontSize||16) + 2) + 'px');
    botones[4].addEventListener('click', () => txt.style.fontSize = (parseInt(txt.style.fontSize||16) - 2) + 'px');
    botones[5].addEventListener('click', cortar);
    botones[6].addEventListener('click', () => navigator.clipboard.writeText(txt.value));
    botones[7].addEventListener('click', async () => txt.value += await navigator.clipboard.readText());
}

// Función para rodear el texto seleccionado
function envolverTexto(simbolo){
    let ini = txt.selectionStart;
    let fin = txt.selectionEnd;
    let antes = txt.value.substring(0, ini);
    let medio = txt.value.substring(ini, fin);
    let despues = txt.value.substring(fin);
    txt.value = antes + simbolo + medio + simbolo + despues;
}

// Cortar
function cortar(){
    navigator.clipboard.writeText(txt.value);
    txt.value = "";
}

// Botón mostrar estadísticas
btn.addEventListener("click", () => {
    let t = txt.value;

    let salida = `
ESTADÍSTICAS DEL TEXTO
* Palabras                  → ${contarPalabras(t)}
* Signos de puntuación      → ${contarSignos(t)}
* Vocales                   → ${contarVocales(t)}
* Consonantes               → ${contarConsonantes(t)}
* Dígitos                   → ${contarDigitos(t)}
* Palabras con Mayúscula    → ${palabrasMayuscula(t)}
* Palabras con minúscula    → ${palabrasMinuscula(t)}
* Párrafos                  → ${contarParrafos(t)}
* Total de caracteres       → ${contarCaracteres(t)}
* Texto invertido:
${invertirTexto(t)}
    `.trim();

    stats.textContent = salida;
    stats.style.display = "block";
});

let dark = false;
const botonDark = document.createElement('button');
botonDark.textContent = "🌙";
botonDark.style.marginLeft = "10px";
document.querySelector('.botones').appendChild(botonDark);

botonDark.addEventListener('click', () => {
    dark = !dark;
    if(dark){
        document.body.style.background = "#222";
        document.querySelector('.contenedor').style.background = "#333";
        document.querySelector('.contenedor').style.color = "white";
        txt.style.background = "#555";
        txt.style.color = "white";
        botonDark.textContent = "☀️";
    } else {
        document.body.style.background = "#f4f4f4";
        document.querySelector('.contenedor').style.background = "white";
        document.querySelector('.contenedor').style.color = "black";
        txt.style.background = "white";
        txt.style.color = "black";
        botonDark.textContent = "🌙";
    }
});

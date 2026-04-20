// FASE 1 - esercizi typescript
// li faccio tutti qui e poi apro la console per vedere se funziona

// ======================================================
// 1. i 2 modi di dichiarare una variabile sono:
//    - let   (si può cambiare il valore dopo)
//    - const (non si può cambiare il valore dopo)
// ======================================================

// ======================================================
// 2. tre modi di dichiarare variabili
// ======================================================

var primoModo = "questo è var, il prof ha detto di non usarlo però"
let secondoModo = "questo è let, si può riassegnare"
const terzoModo = "questo è const, non si può cambiare"

console.log(primoModo)
console.log(secondoModo)
console.log(terzoModo)

// ======================================================
// 3. typescript viene chiamato "superset di javascript"
//    aggiunge i TIPI alle variabili, tipo string, number ecc
//    il browser non lo capisce quindi viene convertito in js
// ======================================================

// ======================================================
// 4. variabili con tutti i tipi
// ======================================================

let nome: string = "mario"
let eta: number = 20
let maggiorenne: boolean = true
let cosaNulla: null = null
let nonSoAncoraIlValore: undefined = undefined

// array (lista di cose)
let numeriCasuali: number[] = [1, 2, 3]
let nomi: string[] = ["luca", "anna", "gianni"]

// oggetto
let utente: { nome: string; eta: number } = {
  nome: "mario",
  eta: 20
}

console.log("string:", nome)
console.log("number:", eta)
console.log("boolean:", maggiorenne)
console.log("null:", cosaNulla)
console.log("undefined:", nonSoAncoraIlValore)
console.log("array di numeri:", numeriCasuali)
console.log("array di stringhe:", nomi)
console.log("oggetto:", utente)

// ======================================================
// 5. come accedo a un elemento specifico di un array?
//    con le parentesi quadre e l'indice
//    ATTENZIONE: si conta da 0, non da 1!
// ======================================================

let frutta: string[] = ["mela", "banana", "pera"]
console.log(frutta[0]) // mela - il primo ha indice 0
console.log(frutta[1]) // banana
console.log(frutta[2]) // pera

// ======================================================
// 6. array myNumbers con 20 numeri misti
// ======================================================

// ho messo numeri a caso, alcuni positivi alcuni negativi
let myNumbers: number[] = [5, -3, 12, 42, 0, 7, -9, 33, 18, 55, -1, 4, 66, 8, -20, 3, 9, 77, -6, 14]

// il quarto valore ha indice 3 (0,1,2,3)
console.log("quarto valore:", myNumbers[3])

// il decimo valore ha indice 9
console.log("decimo valore:", myNumbers[9])

// ======================================================
// 7. i loop che conosco
// ======================================================

// -- for classico --
// uso i per contare, parto da 0, vado fino alla lunghezza dell'array
console.log("--- for classico ---")
for (let i = 0; i < myNumbers.length; i++) {
  console.log("indice", i, "valore", myNumbers[i])
}

// -- while --
// finchè la condizione è vera continua
console.log("--- while ---")
let i = 0
while (i < myNumbers.length) {
  console.log("indice", i, "valore", myNumbers[i])
  i++ // mi ricordo sempre di incrementare se no loop infinito!
}

// -- do while --
// uguale al while ma parte almeno una volta
console.log("--- do while ---")
let j = 0
do {
  console.log("indice", j, "valore", myNumbers[j])
  j++
} while (j < myNumbers.length)

// -- for of --
// più semplice del for classico, mi dà direttamente il valore
console.log("--- for of ---")
for (let valore of myNumbers) {
  console.log("valore:", valore)
}

// -- forEach --
// metodo degli array, funziona con una funzione freccia
console.log("--- forEach ---")
myNumbers.forEach(function(valore, indice) {
  console.log("indice", indice, "valore", valore)
})

// ======================================================
// 8a. array con solo i numeri pari - SENZA referenza
//
// nota importante sulla referenza:
// se faccio: let copia = myNumbers
// non sto copiando l'array! sto copiando il "riferimento"
// quindi se modifico copia, si modifica anche myNumbers!
//
// per fare una copia vera uso .filter() che crea un nuovo array
// ======================================================

// .filter() scorre ogni elemento e tiene solo quelli dove la funzione è true
// n % 2 === 0 significa "il resto della divisione per 2 è zero" = pari
let numeriPari: number[] = myNumbers.filter(function(n) {
  return n % 2 === 0
})

console.log("numeri pari:", numeriPari)

// ======================================================
// 8b. array con il PRIMO elemento che rispetta una condizione
//
// condizione scelta: numeri maggiori di 10
// uso .find() che si ferma appena trova il primo
// poi lo metto in un array
// ======================================================

let primoMaggiore10 = myNumbers.find(function(n) {
  return n > 10
})

// find può restituire undefined se non trova niente, lo controllo
let arrayConPrimo: number[] = []
if (primoMaggiore10 !== undefined) {
  arrayConPrimo = [primoMaggiore10]
}

console.log("primo numero maggiore di 10:", arrayConPrimo)

// ======================================================
// 8c. raddoppia tutti i valori di myNumbers
//
// uso .map() che crea un nuovo array con i valori trasformati
// myNumbers originale rimane uguale!
// ======================================================

let myNumbersRaddoppiati: number[] = myNumbers.map(function(n) {
  return n * 2
})

console.log("myNumbers originale:", myNumbers)
console.log("myNumbers raddoppiato:", myNumbersRaddoppiati)

// controllo che i due array di prima non siano cambiati
// se ho usato filter e find correttamente, non si toccano
console.log("numeri pari (non deve cambiare):", numeriPari)
console.log("primo maggiore 10 (non deve cambiare):", arrayConPrimo)

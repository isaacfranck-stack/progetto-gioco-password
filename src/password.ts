// =============================
// GIOCO DELLA PASSWORD
// =============================

// la password segreta - cambiala qui se vuoi
const passwordSegreta: number[] = [2, 2, 7, 9, 2]

// contatore dei tentativi - parte da 0
let numeroDiTentativi: number = 0

// =============================
// PRENDO GLI ELEMENTI DALLA PAGINA
// =============================

const bottone = document.getElementById("bottoneVerifica") as HTMLButtonElement
const divMessaggio = document.getElementById("messaggio") as HTMLDivElement
const divTentativi = document.getElementById("tentativi") as HTMLParagraphElement

// prendo tutte e 5 le caselle insieme in un array
const inputs = document.querySelectorAll<HTMLInputElement>(".casella")

// =============================
// EVENTI
// =============================

// quando clicco il bottone verifico la password
bottone.addEventListener("click", function () {
  verificaPassword()
})

// quando premo INVIO su una casella verifico la password
inputs.forEach(function (input) {
  input.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
      verificaPassword()
    }
  })
})

// quando scrivo in una casella:
// - accetto solo numeri 0-9
// - passo automaticamente alla casella successiva
inputs.forEach(function (input, indice) {
  input.addEventListener("input", function () {

    // rimuovo tutto quello che non è un numero
    input.value = input.value.replace(/[^0-9]/g, "")

    // se per qualche motivo sono rimasti più caratteri, tengo solo il primo
    if (input.value.length > 1) {
      input.value = input.value.slice(0, 1)
    }

    // se ho scritto qualcosa e non sono all'ultima casella, vado alla prossima
    if (input.value !== "" && indice < inputs.length - 1) {
      inputs[indice + 1].focus()
    }
  })
})

// =============================
// FUNZIONE PRINCIPALE
// =============================

function verificaPassword() {

  // leggo quello che ha scritto l'utente e lo metto in un array
  let tentativo: number[] = []

  inputs.forEach(function (input) {
    let numero = parseInt(input.value)
    tentativo.push(numero)
  })

  // controllo che tutte e 5 le caselle siano compilate con un numero
  let tuttiCompilati: boolean = true

  for (let i = 0; i < tentativo.length; i++) {
    if (isNaN(tentativo[i])) {
      tuttiCompilati = false
    }
  }

  // se qualche casella è vuota mostro un avviso e mi fermo
  if (tuttiCompilati === false) {
    mostraMessaggio("⚠️ Devi riempire tutte e 5 le caselle!", "rosso")
    return
  }

  // aggiorno il numero di tentativi
  numeroDiTentativi = numeroDiTentativi + 1
  divTentativi.textContent = "tentativi: " + numeroDiTentativi

  // conto quante cifre sono nella posizione giusta
  let cifreCorrette: number = 0

  for (let i = 0; i < tentativo.length; i++) {
    if (tentativo[i] === passwordSegreta[i]) {
      cifreCorrette = cifreCorrette + 1
    }
  }

  // mostro il messaggio giusto in base al risultato
  if (cifreCorrette === 5) {
    // ha indovinato tutto!
    mostraMessaggio("✅ Password corretta! Complimenti!", "verde")
    bottone.disabled = true

  } else if (cifreCorrette === 0) {
    // nessuna cifra giusta
    mostraMessaggio("❌ Nessuna cifra corretta, riprova!", "rosso")

  } else {
    // alcune cifre giuste ma non tutte
    // uso il ternario per scrivere "cifra" o "cifre" in base al numero
    let parolaCifra: string = cifreCorrette === 1 ? "cifra" : "cifre"
    mostraMessaggio("🟡 Hai " + cifreCorrette + " " + parolaCifra + " corretta su 5", "giallo")
  }
}

// =============================
// FUNZIONE CHE MOSTRA IL MESSAGGIO
// =============================

function mostraMessaggio(testo: string, colore: string) {

  // prima rimuovo i colori vecchi
  divMessaggio.classList.remove("verde", "giallo", "rosso")

  // scrivo il testo e aggiungo il colore nuovo
  divMessaggio.textContent = testo
  divMessaggio.classList.add(colore)

  // lo rendo visibile (di default era nascosto con display: none)
  divMessaggio.style.display = "block"
}

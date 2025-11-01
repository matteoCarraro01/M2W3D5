// Il tuo compito è creare un sito e-commerce per Smartphones.
// L'homepage che stai per creare sarà la vetrina dei prodotti disponibili, con qualche informazione per ciascun prodotto.
// Non sono richieste funzionalità di carrello/cassa.
// - Completa gli esercizi dall'1 al 6 SOLAMENTE con HTML
// - Completa gli altri esercizi con JS

//ESERCIZI IN HTML

// ESERCIZIO 1: Inserisci un tag h1 con il nome del tuo negozio
// ESERCIZIO 2: Aggiungi una tabella con i 5 prodotti più in vista del tuo negozio
// ESERCIZIO 3: Aggiungi per ogni prodotto un'immagine, un titolo, una descrizione e un prezzo
// ESERCIZIO 4: Per ogni elemento della tabella aggiungi un link di Amazon al prodotto esistente
// ESERCIZIO 5: Aggiungi un footer con il nome e l'indirizzo del tuo negozio
// ESERCIZIO 6: Aggiungi un campo testuale in cui l'utente può lasciare un commento su un prodotto (al momento non serve inserire nessuna "vera" funzionalità di POST/salvataggio!)

//ESERCIZI IN JS
// ESERCIZIO 7: Scrivi una funzione per cambiare il contenuto del tag h1 in qualcos'altro
// ESERCIZIO 8: Scrivi una funzione per cambiare il colore di background della pagina
// ESERCIZIO 9: Scrivi una funzione per cambiare l'indirizzo presente nel futuro in un altro, fittizio
// ESERCIZIO 10: Scrivi una funzione per aggiungere una classe CSS ad ogni link Amazon della tabella
// ESERCIZIO 11: Scrivi una funzione per aggiungere/togliere una classe CSS a tutte le immagini della tabella; questa classe deve modificare la visibilità/invisibilità dell'immagine
// ESERCIZIO 12: Scrivi una funzione per cambiare il colore del prezzo di ogni prodotto in uno differente, ogni volta che viene invocata



// esercizio 7
function changeTitle() {
    let myH1 = document.querySelector('h1');
    myH1.innerText = 'Smartphone';
    //myH1.innerHTML = '<strong> smartphone </strong>'


}

changeTitle();


// esercizio 8
function newBackground() {
    let mybody = document.querySelector('body');
    mybody.style.backgroundColor = 'blue';
}

newBackground();


// esercizio 9
function newFooter() {
    let myFooter = document.getElementsByTagName('footer');
    console.log(myFooter);
    myFooter[0].innerText = 'Via Lazio, 45'
}

newFooter();

// esercizio 10
function newLink() {
    let myLink = document.querySelectorAll('a');
    console.log(myLink);
    for (let i = 0; i < myLink.length; i++) {
        myLink[i].classList.add('amazon')
        //myLink[i].className = 'amazon'
    }
}

newLink()

// esercizio 11
function noImg() {
    let myImg = document.querySelectorAll('img');
    console.log(myImg);

    for (let i = 0; i < myImg.length; i++) {
        myImg[i].classList.toggle('disappear')
    }
}


// esercizio 12
let colori = ['red', ' darkblue', 'yellow', 'green', 'white', 'pink']

function newColor() {
    let myColor = document.querySelectorAll('td');
    console.log(myColor);
    let randomIndex = Math.floor(Math.random() * colori.length);

    let color = colori[randomIndex];
    for (let i = 0; i < myColor.length; i++) {
        myColor[i].style.color = color;

    }
}

newColor()
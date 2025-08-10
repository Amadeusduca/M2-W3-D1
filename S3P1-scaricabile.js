/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

let numberOne = 4
let numberTwo = 4
function sum(){
    if (numberOne !== numberTwo){
        console.log(numberOne + numberTwo)
    } else if (numberOne === numberTwo){
        console.log((numberOne + numberTwo)*3)
    }
}
sum(numberOne)

/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

let numberThree = 400

function boundary(){
    if (numberThree > 20 && numberThree <= 100 || numberThree === 400){
        console.log(true)
    } else{
        console.log(false)
    }
}
boundary(numberThree)

/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/

const string = "amadeus"
const reversed = reverseString(string)
function reverseString(){
    return string.split("").reverse().join("")
}

console.log(reversed)

/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/
const stringUp = "sono la stringa"
const capitalized = upperFirst(stringUp)
function upperFirst(str){
    return str.replace(/\b\w/g, function(char){
        return char.toUpperCase()
    })
}
console.log(capitalized)
/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/


//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/
let l1 = 10
let l2 = 10
const result = area(l1, l2)
function area(l1, l2){
    return l1 * l2 
}
console.log(result)

/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/
let nbr = 20
function crazyDiff(){
    if(nbr < 19){
        console.log(nbr - 19)
    } else if (nbr > 19){
        console.log((nbr - 19) * 3)
    }
}
crazyDiff(nbr)
/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/
const sentence = " code questa è la stringa "
const word ="code"
const newSentence = codify(sentence)
function codify(){
    if(sentence.includes(word)){
        console.log(sentence)
    } else {
        console.log(word + sentence)
    }
}
console.log(newSentence)

/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

const one = 13

function chek3and7(){
    if( one % 3 === 0 || one % 7 === 0){
        console.log(true)
    } else {
        console.log(false)
    }
}
chek3and7(one)
/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/

const w = "stinga seza il primo e ultimo carattere"
const wCut = cutstring(w)
function cutstring(){
    return w.slice(1, -1)
}
console.log(wCut)
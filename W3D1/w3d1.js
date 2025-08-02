/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, 
 ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function crazySum(num1, num2) {
    if (num1 === num2) {
        return ((num1 + num2) * 3)
    } else
        return (num1 + num2)
}
console.log(crazySum(5, 5));
console.log(crazySum(5, 4));

/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e 
 ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function boundary(num) {
    return (num >= 20 && num <= 100) || num === 400;
}
console.log(boundary(20))
console.log(boundary(90))
console.log(boundary(100))
console.log(boundary(400))
console.log(boundary(300))


/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function reverseString(string) {
    return string.split('').reverse().join('');
}
const test = reverseString('EPICODE')
console.log(test)

/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni
  lettera iniziale di ogni parola.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function upperFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1)
}
const upperFirstTest = upperFirst('epicode')
console.log(upperFirstTest)

/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n 
 e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const randomNumber = []

function giveMeRandom(n) {
    for (let i = 0; i < n; i++) {
        const random = Math.floor(Math.random() * 11);
        randomNumber.push(random);

    }
    console.log(randomNumber);
    return randomNumber;
}
giveMeRandom(5);

//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function area(l1, l2) {
    return l1 * l2
}
const rectangle = area(15, 10)
console.log(rectangle)
/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function crazyDiff(num) {
    if (Math.abs(num - 19) > 19) {
        return Math.abs(num - 19) * 3
    } else {
        return Math.abs(num - 19)
    }
}

console.log(crazyDiff(15));
console.log(crazyDiff(50));


/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato,
  ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function codify(string) {
    if (string.startsWith('code')) {
        return string;
    } else {
        return 'code' + string;
    }
}
console.log(codify('LA'))
console.log(codify('codeLLA'))


/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function check3and7(n) {
    return n % 3 === 0 || n % 7 === 0
}
console.log(check3and7(9))
console.log(check3and7(28))
console.log(check3and7(8))
console.log(check3and7(20))


/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function cutString(string) {
    return string.slice(1, -1)
}
console.log(cutString('casa'))
const wordContainerDiv = document.getElementById('word-container');

const word = 'Kuresösaare Ametikool';

let guess = '';

[...word].forEach(char => {

    console.log(char, char.match(/[\p{Letter}\p{Mark}]+/gu))
    if ( char.match(/[\p{Letter}\p{Mark}]+/gu) ) {
        guess += '_ ';
    } else {
        guess += '  ';
    }

});

guess = guess.trim();
console.log(guess);
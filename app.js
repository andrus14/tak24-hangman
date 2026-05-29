const wordContainerDiv = document.getElementById('word-container');
const alphabetContainerDiv = document.getElementById('alphabet-container');
const livesSpan = document.getElementById('lives');

let lives = 10;
const alphabet = 'abdefghijklmnoprsšzžtuvõäöü'.split('');
const word = 'Kuressaare Ametikool';
let guess = '';

alphabet.forEach( l => {
    const letterDiv = document.createElement('div');
    letterDiv.id = l;
    letterDiv.innerText = l.toUpperCase();
    alphabetContainerDiv.append(letterDiv);
});

[...word].forEach(char => {

    if ( alphabet.includes(char.toLowerCase()) ) {
        guess += '_ ';
    } else {
        guess += char + ' ';
    }

});

guess = guess.trim();
wordContainerDiv.innerText = guess;

document.addEventListener('keydown', e => {

    let isCorrectLeter = false;

    for ( let i = 0; i < word.length; i++ ) {
        let c = word[i].toLowerCase();

        if ( c == e.key.toLowerCase() ) {

            let aGuess = guess.split('');
            aGuess[i*2] = word[i];
            guess = aGuess.join('');

            isCorrectLeter = true;
        }

    }

    const letterDiv = document.getElementById(e.key.toLowerCase());
    if ( isCorrectLeter ) {
        letterDiv.classList.add('correct');
    } else {
        letterDiv.classList.add('incorrect');
        lives--;
    }

    wordContainerDiv.innerText = guess;
    livesSpan.innerText = lives;

});

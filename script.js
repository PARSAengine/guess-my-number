'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const message = document.querySelector('.message');
const number = document.querySelector('.number');
const scoreEl = document.querySelector('.score');
const guessInput = document.querySelector('.guess');

document.querySelector('.check').addEventListener('click', () => {
  const guess = Number(guessInput.value);

  if (!guess) {
    message.textContent = '⛔️ No number!';
  } else if (guess === secretNumber) {
    message.textContent = '🎉 Correct Number!';
    number.textContent = secretNumber;
    document.body.classList.add('win');

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (score > 1) {
    message.textContent = guess > secretNumber ? '📈 Too high!' : '📉 Too low!';
    scoreEl.textContent = --score;
  } else {
    message.textContent = '💥 You lost the game!';
    scoreEl.textContent = 0;
    document.body.classList.add('lose');
  }
});

document.querySelector('.again').addEventListener('click', () => {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  message.textContent = 'Start guessing...';
  scoreEl.textContent = score;
  number.textContent = '?';
  guessInput.value = '';
  document.body.classList.remove('win', 'lose');
});

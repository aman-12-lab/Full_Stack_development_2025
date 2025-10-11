'use strict';

const num = prompt('How many dice do you want to roll?');
let sum = 0;

for (let i = 0; i < num; i++) {
  sum += Math.floor(Math.random() * 6) + 1;
}

document.write(`You rolled ${num} dice. The total sum is ${sum}.`);

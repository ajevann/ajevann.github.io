const fs = require('fs');

const run = () => {
  // convert data to array of arrays
  // start at the end, sum all of the last index (50)
  // mod result, save reminder
  // move on to next index (49), repeat

  const dataRaw = fs.readFileSync('./data.txt', 'utf-8'); // 5,537,376,230
  const numbers  = dataRaw.split(',').map(n => n.split(''));

  let remainder = 0;
  let total = [];
  for (let index = numbers[0].length - 1; index >= 0; index--) {
    total[index] = remainder;

    for (let number = 0; number < numbers.length; number++) {
      total[index] += Number(numbers[number][index]);
    }

    remainder = Math.floor( total[index] / 10 );
    total[index] = total[index] % 10;
  }

  total.unshift(remainder);
  total = total.join('');

  console.log(total);
  console.log(total.substring(0, 10));
}

run();
const fs = require('fs');

const run = () => {
  // Read the raw data from '022-data.txt' synchronously.
  const dataRaw = fs.readFileSync('./022-data.txt', 'utf-8');

  // Clean up the raw data: remove quotes and split by commas to get an array of strings (names).
  let data = (dataRaw || '').replaceAll('\"', '').split(',');

  // Sort the data array alphabetically.
  data.sort();

  let total = 0;
  // Iterate over the sorted names to calculate the total score.
  data.forEach((name, i) => {
    // Convert each character in the name to its corresponding letter value (A=1, B=2, ...).
    // ASCII code for 'A' is 65. We subtract 64 to make 'A' result in 1.
    const decimals = [...name].map(char => char.codePointAt(0) - 64);

    // Calculate the word total by summing the letter values.
    const wordTotal = decimals.reduce((sum, letter) => sum + (letter), 0);

    // Add to the grand total, multiplied by its rank (i + 1).
    total += (wordTotal * (i + 1));
  });

  // Output the final calculated total.
  console.log('total:', total);
}

// Execute the main function.
run();
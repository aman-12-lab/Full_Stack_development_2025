function checkLeapYear() {
  const year = Number(document.getElementById('yearInput').value);
  const result = document.getElementById('result');

  if (isNaN(year) || year <= 0) {
    result.textContent = 'Please enter a valid positive year.';
    return;
  }

  // Leap year rule
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    result.textContent = `${year} is a leap year.`;
  } else {
    result.textContent = `${year} is not a leap year.`;
  }
}


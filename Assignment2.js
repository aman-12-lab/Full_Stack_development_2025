function sayHello() {
  const name = document.getElementById('nameInput').value;
  const result = document.getElementById('result');

  if (name.trim() === '') {
    result.textContent = 'Please enter your name.';
  } else {
    result.textContent = `Hello, ${name}!`;
  }
}

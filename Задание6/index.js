let userText = prompt('Введите текст').trim()
let fragmentOftext = promt('Введите слово из текста').trim()

let indexOfWorld = userText.indexOf(fragmentOftext)
let resultStringString = userText.slice(0 , indexOfWorld)
alert(`Результат: ${resultString}`);
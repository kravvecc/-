const myName = 'Denis'
const programmingLanguage = 'JavaScript'
const courseCreatorName = 'Vladilen'
const reasonText = 'Смена сферы'
const numberOfMonth = 0


let myInfoText = `Всем привет! Меня зовут ${myName}.
Сейчас я изучаю язык программирования ${programmingLanguage} на курсе по ${programmingLanguage} у ${courseCreatorName}.
Я хочу стать веб-разработчиком, потому что ${reasonText}. До этого я изучал ${programmingLanguage } ${numberOfMonth} месяцев.
Я уверен что пройду данный курс до конца`


myInfoText = myInfoText.replaceAll('JavaScript' , 'javascript')
myInfoText = myInfoText.replaceAll('курс' , 'КУРС')

console.log(myInfoText)
console.log(myInfoText.length)
console.log(myInfoText[0])
console.log(myInfoText[250])
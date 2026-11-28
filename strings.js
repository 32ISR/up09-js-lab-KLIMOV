const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase() .slice(0))

const name = "Иванов Иван"
const group = "ИСР-21"
const srball = "4.75"
console.log(`Студент: ${name}, группа: ${group}, средний балл: ${srball}`)
const data = "2025-03-15"
const split = data.split("-")
console.log(`${split[2]}-${split[1]}-${split[0]}`)
const razrab = "Node.js разработчик"
console.log(razrab.startsWith("Node"), razrab.endsWith("разработчик"))
console.log("42".padStart(8, "0"))    
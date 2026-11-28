const one = [4, 5, 3, 5, 2, 4, 5, 3];
const sum = one.reduce((accumulator, currentGrade) => accumulator + currentGrade, 0);
const two = (sum / one.length).toFixed(2); 
console.log(` Средний балл: ${two}`); 


const oner = one.filter(grade => grade > 3);
console.log(`Оценки выше 3:`, oner); // [4, 5, 5, 4, 5]
const onee = oner.map(grade => `Оценка: ${one}`);
console.log(`Отформатированные оценки:`, onee);


const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort()
console.log(fruits.join(", "))


const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
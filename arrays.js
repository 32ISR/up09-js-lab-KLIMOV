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
const men15000 = products.filter(sixseven =>sixseven.price <10000)
const vivod = men15000.map(sixseven => `Товары меньше меньше 10000: ${sixseven.name}`)
console.log(vivod)
const vivod1 = products.map(sixseven2 => `Все товары: ${sixseven2.name}`)
console.log(vivod1)
const sumprod = products.reduce((acc, sixseven3) => acc + sixseven3.price, 0)
console.log(`Сумма всех товаров ${sumprod}`)



const numbers = [12, 45, 7, 33, 18];
const hasOver40 = numbers.some(num => num > 40);
console.log(hasOver40); 
const allOver5 = numbers.every(num => num > 5);
console.log(allOver5); 
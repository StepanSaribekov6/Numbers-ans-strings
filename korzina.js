const price = 599.99;
const NumOfBooks = 3;
const delivery = 250;

const total = (price * NumOfBooks) + delivery;
const totalFixed = total.toFixed(2);

console.log("Округлённый итог:", totalFixed);
console.log("Тип данных:", typeof totalFixed);
const transactionId = 9999999999999999n;

const newId = transactionId + 1n;

console.log("Исходный ID:", transactionId);
console.log("Новый ID:", newId);
console.log("Тип результата:", typeof newId);
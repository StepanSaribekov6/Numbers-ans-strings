const randomId = Math.floor(Math.random() * 100) + 1;

if(randomId >= 1 && randomId <= 100) {
    console.log(`Order ID: ${randomId}`);
} else {
    console.log(`Something is wrong... ID = ${randomId}`);
}
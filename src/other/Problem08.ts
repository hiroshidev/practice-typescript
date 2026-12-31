const price: number = 1980;

const priceText: string = String(price);
const priceFixed: string = price.toFixed(2);
const quantyText: string = "3";

const quantity: number = Number(quantyText);

console.log(`${priceText}` + "Y");
console.log(priceFixed);
console.log(`${price * quantity}`);


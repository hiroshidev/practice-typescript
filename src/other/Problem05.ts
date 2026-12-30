const taxRate: number = 0.1;
const prices: number[] = [300, 150, 480];
let total: number = 0;

for(const price of prices) {
    total = total + price

    
}

const totalWithTax = total * (1 + taxRate);

console.log(`subtaitle: ${total}`);
console.log(`total: ${totalWithTax}`);


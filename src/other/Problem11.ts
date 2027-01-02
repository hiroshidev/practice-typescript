function checkEvenOdd(n: number): string{
    if (n % 2 === 0) {
        return "even"
        
        
    } else {
        return "odd"
        
    }

}

const numbers = [4, 7];
for(const n of numbers) {
    console.log(`${n} ${checkEvenOdd(n)}`);
}
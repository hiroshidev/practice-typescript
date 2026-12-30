const Num01: number[] = [50, 30, 20, 30];
const Num02: number[] = [60, 40, 30, 100];

const addResult: number[] = [];      // 足し算 (+)
const subResult: number[] = [];      // 引き算 (-)
const mulResult: number[] = [];      // 掛け算 (*)
const divResult: number[] = [];      // 割り算 (/)

for (let i = 0; i < Num01.length; i++) {
  addResult.push(Num01[i] + Num02[i]);
  subResult.push(Num01[i] - Num02[i]);
  mulResult.push(Num01[i] * Num02[i]);
  divResult.push(Num01[i] / Num02[i]);
}

console.log("足し算:", addResult); // [110, 70, 50, 130]
console.log("引き算:", subResult); // [-10, -10, -10, -70]
console.log("掛け算:", mulResult); // [3000, 1200, 600, 3000]
console.log("割り算:", divResult); // [0.8333..., 0.75, 0.6666..., 0.3]
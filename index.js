let arr1 = [2, -5, -9, 2, -4, 5, 34, -11, 2, 3, -4, 5, -6, 9];

let sumNeg = 0;
for (let i = 0; i < arr1.length; i++) {
  if (arr1[i] < 0) {
    sumNeg += arr1[i];
  }
}
console.log("Сума від’ємних =", sumNeg);

let max = arr1[0], min = arr1[0];
let maxI = 0, minI = 0;

for (let i = 0; i < arr1.length; i++) {
  if (arr1[i] > max) { max = arr1[i]; maxI = i; }
  if (arr1[i] < min) { min = arr1[i]; minI = i; }
}

let start = Math.min(maxI, minI) + 1;
let end = Math.max(maxI, minI);
let product = 1;

for (let i = start; i < end; i++) {
  product *= arr1[i];
}

console.log("Добуток між max і min =", product);

let arr2 = [45, -65, 48, 52, -45, -78, -96, 25, 14, 25, 45];

let prodEven = 1;
for (let i = 0; i < arr2.length; i++) {
  if (i % 2 === 0) {
    prodEven *= arr2[i];
  }
}
console.log("Добуток з парними індексами =", prodEven);

let max2 = arr2[0], min2 = arr2[0];
let maxI2 = 0, minI2 = 0;

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] > max2) { max2 = arr2[i]; maxI2 = i; }
  if (arr2[i] < min2) { min2 = arr2[i]; minI2 = i; }
}

let start2 = Math.min(maxI2, minI2) + 1;
let end2 = Math.max(maxI2, minI2);

let sumBetween = 0;
for (let i = start2; i < end2; i++) {
  sumBetween += arr2[i];
}
console.log("Сума між max і min =", sumBetween);

let arr3 = [45, 65, 48, 52, 45, -78, -96, 25, 14, 25, 45];

let max3 = arr3[0];
let maxI3 = 0;
for (let i = 0; i < arr3.length; i++) {
  if (arr3[i] > max3) {
    max3 = arr3[i];
    maxI3 = i;
  }
}
console.log("Індекс максимального =", maxI3);

let sumBefore = 0;
for (let i = 0; i < arr3.length; i++) {
  if (arr3[i] < 0) break;
  sumBefore += arr3[i];
}
console.log("Сума до першого від’ємного =", sumBefore);

let A = Array.from({length: 100}, () => Math.floor(Math.random() * 201 - 100));

let sumA = 0;
for (let i = 0; i < A.length; i++) {
  sumA += A[i];
}
console.log("Сума елементів масиву A =", sumA);

let B = Array.from({length: 50}, () => Math.floor(Math.random() * 201 - 100));

let prodOdd = 1;
for (let i = 0; i < B.length; i++) {
  if (B[i] % 2 !== 0) {   
    prodOdd *= B[i];
  }
}
console.log("Добуток непарних елементів B =", prodOdd);

let C = Array.from({length: 50}, () => Math.floor(Math.random() * 201 - 100));

let minC = C[0];
for (let i = 1; i < C.length; i++) {
  if (C[i] < minC) minC = C[i];
}

let indexes = [];
for (let i = 0; i < C.length; i++) {
  if (C[i] === minC) {
    indexes.push(i);
  }
}

console.log("Мінімальне значення =", minC);
console.log("Індекси мінімальних =", indexes);


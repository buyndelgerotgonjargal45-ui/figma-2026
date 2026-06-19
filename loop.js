// 1. Print every element of the array, each on its own line.
const fruits = ["apple", "banana", "cherry"];
// Expected:
//   apple
//   banana
//   cherry
// your code here
for(let i = 0; i < 3; i++) {
    console.log(fruits[i])
}
 


// 2. Add up all the numbers and print the total.

// Expected: 108
// your code here
let sum = 0
const nums = [4, 8, 15, 16, 23, 42];
for (let i = 0; i < 6; i++) {
  sum = sum + nums[i]
}
 console.log(sum)

// 3. Count how many numbers in the array are even, and print the count.
const values = [3, 6, 9, 12, 15, 18];
// Expected: 3
// your code here
let a = 0
for (let i = 0; i < 6; i++){
    if(values[i] % 2 == 0){
        a = a + 1;
    }
}
console.log(a)
   





 


// 4. Find and print the largest number in the array.
const scores = [42, 17, 99, 23, 56];
// Expected: 99
// your code here
let max = scores[0]
for ( let i = 1; i < 5; i++) {
    if( max < scores[i] ) {
        max = scores[i]
    }
      
} 
console.log(max)


// 5. Find the smallest number AND the index where it sits.
//    Print:  smallest <value> at index <i>
const temps = [12, 5, 8, 3, 20];
// Expected: smallest 3 at index 3
// your code here
let min = temps[0];

for ( let i = 1; i < 5; i++) {
    if( min > temps[i]) {
        min = temps[i];
        
    }
} console.log(min)

// 6. Build a NEW array where every number is doubled, then print it.
const base = [1, 2, 3, 4];
// Expected: [ 2, 4, 6, 8 ]
// your code here
let doubled = [];
for ( let i = 0; i < 4; i++) {
    doubled.push(base[i]* 2);
} 
console.log(doubled)


// 7. Count how many times the target value appears in the array.
const items = [1, 2, 2, 3, 2, 4];
const target = 2;
// Expected: 3
// your code here
let targetCount = 0;
for ( let i = 0; i < 6; i++) {
    if (items[i] ===target) {
        targetCount = targetCount + 1;
    }

} console.log(targetCount)


// 8. Calculate and print the average of the numbers.
const data = [10, 20, 30, 40];
let dataSum= 0;
// Expected: 25
// your code here
for ( let i = 0; i < 4; i++) {
   datasum = dataSum + data[i]
}
console.log(dataSum/4)

// 9. Build a NEW array containing only the numbers greater than 10,
//    then print it.
const list = [5, 12, 8, 20, 3, 15, 100, 10];
// Expected: [ 12, 20, 15 ]
// your code here
let a = [];
for (let i = 0; i < list.length; i++) {
    if (list[i] >= 10 ) {
       a.push(list[i])
    }
} console.log(a)


// 10. Reverse the array into a NEW array WITHOUT using .reverse().
//     Then print the new array.
const letters = ["a", "b", "c", "d"];
// Expected: [ 'd', 'c', 'b', 'a' ]
// your code here 
let a = [];
for (let i = 3; i >= 0; i--) {
    a.push(letters[i])
} console.log(a)
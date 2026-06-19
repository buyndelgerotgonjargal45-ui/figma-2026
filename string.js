// 1. Print each character of the word on its own line.
const word = "code";
// Expected:
//   c
//   o
//   d
//   e
// your code here
for( let i = 0; i < 4; i++) {
    console.log(word[i])  
}          


// 2. Count the characters using a loop (increment a counter).
//    Do NOT just print .length — count them one by one.
const text = "javascript";
// Expected: 10
// your code here
let s = 0;
for (let i = 0; i < 10; i++) {
  s = s + 1;
} console.log(s)


// 3. Count how many vowels (a, e, i, o, u) are in the string.
const phrase = "education";
// Expected: 5
// your code here
let a = 0;
for (let i = 0; i < 9; i++) {
    phrase[i] 
} console.log(a)


// 4. Count how many times the letter "a" appears.
const sentence = "banana";
// Expected: 3
// your code here
let k = sentence[i];
for ( let i = 0; i < sentence.length; i++) {
    if(sentence[i] === "k") {
        k = k + 1;
    }
} console.log(k)
// 5. Reverse the string into a NEW string (don't use a built-in reverse).
//    Build it character by character, then print it.
const name1 = "elbeg";
// Expected: geble
// your code here
let a =''
for ( let i = 4; i >= 0; i--) {
   a = a+ name1[i]
   
} console.log(a)

// 6. Build a NEW string with all the spaces removed, then print it.
const spaced = "h e l l o";
let noSpace = " "
// Expected: hello
// your code here
for ( let i = 0; i < spaced.length; i++) {
     if (spaced[i] !==" "){
        noSpace = noSpace + spaced[i]
     }
} console.log(noSpace)


// 7. Build a NEW string where every space is replaced with a dash "-".
const title = "learn java script";
// Expected: learn-java-script
// your code here
let newTitle =" "
for (let i = 0; i < title.length; i++) {
     if (title[i] ===" ") {
     newTitle = newTitle + "-"
     } else{
        newTitle = newTitle + title[i]
     }
}
    console.log(newTitle)


// 8. Check if the word is a palindrome (reads the same forwards and
//    backwards). Print true or false.
const candidate = "level";
let newString = []
// let netString = "level"
// if(candidate === netString)
// Expected: true
// your code here
for(let i = 0; i < candidate.length; i++) {
    if (candidate === newString) {
        console.log("true")
    } else{ 
        console.log("false")}
} console.log (candidate)

// 9. Count how many words are in the sentence.
//    Hint: words are separated by spaces.
const line = "I love javascript a lot";
const words= line.length;
// Expected: 5
// your code here
console.log (words)
      




// 10. Count how many UPPERCASE letters are in the string.
//     Hint: a character ch is uppercase when  ch >= "A" && ch <= "Z"
const mixed = "HelloWorldJS";
let upperCount= 0;
let ch= "";
// Expected: 4
// your code here
for (let i = 0; i < mixed.length; i++) {
    let ch = mixed [i];
    if ( ch >= "A" && ch <= "Z") {
        upperCount = upperCount + 1
    }
        
} console.log(upperCount)
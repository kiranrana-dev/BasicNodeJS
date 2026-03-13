// console.log("Basics of NodeJS - Syntax")
//.........................................
// //Add two numbers
//  let a = 2
//  let b = 3
//  let sum = a + b
//  console.log("Sum of two numbers is " + sum)
//............................................

//Print books for loop
// let books = ["Math","phy","eng"]
// for(let i=0; i<books.length; i++){
//     console.log(books[i])
// }
//...................................

// //Check even or odd
// let num = 10
// if(num % 2 == 0){
//     console.log("Even")
// }
// else{
//     console.log("Odd") 
// }
//.......................................

// //Print numbers 1 to 10
// for(let n=0; n<=10; n++){
//     console.log(n)
// }
//...................................

// //Store books
// let cupboard = ["Eng", "Urdu", "Maths"]
// console.log(cupboard)
// //if wanna push array in another array
//  let cupboard = ["Eng", "Urdu", "Maths"]
//  let arr =[]
// arr.push(cupboard)
// console.log(arr)
//.......................................

// //Show array items
// let arr = ["Item1", "Item2", "Item3"]
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i])
// }
//.........................................

// //Simple function program
//   //1. Simple function but we cannot reuse it
//   function greet () {
//     console.log("Greet Kiran")
//   }
//   greet()
//  //2. Reusable
// function greet(name) {
//     console.log("Hello " +name)
// }
// greet("Kiran")
//.....................................

// //Add function
// function add(a,b,c){
//     return a + b + c
// }
// console.log(add(4,5,6))
// console.log(add(1,2,3))
//.......................................

// //Room organize MY IDEA
// let room = {                          //Object 
//  books :[],                   //The arrays are empty
//  shoes :[],                      // in which we can store multiple values
//  clothes :[]                        //Empty arrays are like shelf, cupboard, rack etc
//.........................................

// }
// room.books.push("Math")        //Add items to empty array using .push
// room.shoes.push("Nike")
// room.clothes.push("Jacket")
// console.log(room)
//.......................................

// //Count items
// let tasks = ["Study","Code","Exercise","Eat"]
// console.log(tasks.length)
//...............................................................

// //Take two numbers as input and print their sum, difference, product, and quotient
// let a = 2
// let b = 3

// sum = a + b
// diff = a - b
// pro = a * b
// quo = a / b

// console.log(`sum is ${sum}`)
// console.log(`diff is ${diff}`)
// console.log(`pro is ${pro}`)
// console.log(`quo is ${quo.toFixed(2)}`)  //quo gives long decimal so use toFixed
//....................................................................................

//Find the largest of three numbers
// let a = 5
// let b = 9
// let c = 1
// if(a<b && c<b) {
//     console.log("b is greater")
// }
// else if(b<a && c<a) {
//     console.log("a is greater")
// }
// else{
//     console.log("c is greater")
// }
//........................................................................................

//Convert temperature from Celsius to Fahrenheit. formula  F = (C × 9/5) + 32
// let c = 5
// let f = 0
// f = (c * 9/5) +32
// console.log("Celsius to fahrenheit " + f )
//....................................................................................

//Calculate simple interest (P × R × T / 100)
// let p = 43
// let r = 95
// let t = 93
// let interest = 0
// interest = (p*r*t/100)
// console.log("interest is " + interest)
//...................................................................................

// //Print numbers 1 to 100
// for(let num=1; num<=100; num++) {
//     console.log(num)
// }
//........................................................................................

// //Print only even numbers between 1 and 50
// for(let n=2; n<=50; n++) {
//    if(n % 2 == 0) {
//         console.log(n)
//    }
// }
//          //Also this
//          for(let n = 2; n <= 50; n += 2) {
//     console.log(n)
// }
//................................................................................................

// //Find the sum of all numbers from 1 to N
// let num = 10
// let sum = 0

// for(let n=1; n<=num; n++){
//     sum = sum + 1
// }
// console.log(sum)
//............................................

// //Print the multiplication table of any number

// let num = 2
// for(let i = 1; i<=10; i++) {
     
//     console.log(`${num} x ${i} = ${num * i}`)

// }
//....................................................................

// //Count down from 10 to 1 and print "Blast off!"

// for(let i=10; i>=1; i--){
//     console.log(i)
// }
//     console.log("Blast off")
//................................................................................

// //Reverse a string (e.g. "hello" → "olleh")
// let string = "Hello"
// let result = " "
// for(let i=string.length-1; i>=0; i--){
//             result = result + string[i]
// }
//           console.log(result)
//.......................................................................................

// //Check if a word is a palindrome (e.g. "madam")
// let string = "kiran"
// let reverse = ""
// for(let i=string.length-1; i>=0; i--){
//     reverse = reverse + string[i]
// }
//         if(string == reverse)
//         {
//              console.log("Palindrome")

//         }
// else {
//     console.log("Not palindrome")
// }
//...........................................................................................

//Count how many vowels are in a sentence
let string = "My name is kiran rana"
let count = 0                  
    for(let i= 0; i<string.length; i++) {
     let char = string[i]
     if(char == 'a' || char == 'e' || char == 'i' || char == 'o'  || char == 'u') {
          count++
    }
}
       console.log("Vowels count is " + count)





























//Make tea as a programmar Kiran
// 1.Boil water
// 2.Add tea leaves
// 3.Add sugar
// 4.Add milk
// 5.Boil for 2 minutes
// 6.Pour into cup

// let water = "Water"
// let tea = "tea leaves"
// let sugar = "sugar"
// let milk = "milk"

// console.log("Boiling water.....")
// console.log("Adding tea leaves.....")
// console.log("Adding sugar.....")
// console.log("Adding milk.....")
// console.log("Mixing.....")

// console.log("Tea is Ready Kiran")
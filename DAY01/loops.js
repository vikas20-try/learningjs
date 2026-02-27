// in this file am going to learn about the loops that are there in the java script 


// "for" loops
// for(let i=0;i<4;i++){
//     console.log(i);
// }

//task
// ✏️ Your Turn — Mini Challenge 4
// Task 1: Countdown
// Create a loop that counts DOWN from 10 to 1, then says "Blast off!"
// Expected output:
// plain
// Copy
// 10
// 9
// 8
// ...
// 2
// 1
// Blast off!

// for(let i =10;i>0;i--){
//     if(i>1){
//         console.log(i);
//     }
//     else{
//         console.log(i);
//         console.log("blast");
//     }
// }


// Task 2: FizzBuzz (Classic!)
// Loop from 1 to 15. For each number:
// If divisible by 3 → print "Fizz"
// If divisible by 5 → print "Buzz"
// If divisible by BOTH → print "FizzBuzz"
// Otherwise → print the number

for(let i = 0 ; i<=15;i++){
    if(i%3 === 0 && i%5===0){
        console.log("fizzbuzz:"+i);
    }
    else if(i%3===0){
        console.log("fizz:"+i);
    }
    else if (i%5===0){
        console.log("buzz:"+i);
    }
    else{
        console.log("_________________________");
    }
}
//array methods to extract the elements inside an array
let person = [
    {name:"vikas",age:12,status:true},
    {name:"tom", age:19, status:false},
    {name:"john",age:22,status: true}
];

//const name = person.map(user => user.name);
//console.log(name);

const activeuser = person.filter(user => user.status);
console.log(activeuser);
console.log("not active");
const notactiveuser = person.filter(user => !user.status);
console.log(notactiveuser);

//find the particular one 
console.log("_________________________");
const namefinder = person.filter(user => user.name === "vikas");
console.log(namefinder);
console.log("_________________________");
const total = person.reduce((a,b)=> a+c+ b.age,2,3);
console.log(total);
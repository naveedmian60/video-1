
  const Navmenu = document.getElementById("nav_menu");
  const Navtegglo  = document.getElementById("nav-tegglo");
  const Navclose = document.getElementById("nav_close");
   Navtegglo.onclick = () => Navmenu.style.left = "0";
   Navclose.onclick = () => Navmenu.style.left= "-100%";
   
   const navLink = document.querySelectorAll(".nav_link");
   function linkAction() {
        const Navmenu = document.getElementById("nav_menu");
        Navmenu.style.top = "-100%"
   }
   navLink.forEach(n => n.addEventListener('click', linkAction))

//    const gameName ="Naveed"
//   console.log(`The game made by ${gameName}`)

//   console.log(gameName.length);

//     console.log(gameName.__proto__);
   
// console.log(gameName.charAt(3));

// console.log(gameName.indexOf("e"))


// const number = 123.8966

// console.log(number.toPrecision(3));

// console.log( Math);

// console.log( Math.abs(-4));

// console.log( Math.round(11.123547854));

// console.log( Math.random());
// console.log( (Math.random()*10) + 1);

// let myDate = new Date()

// console.log(myDate.toLocaleString())
// console.log(typeof myDate)


// let myDatecreat = new Date(2026,1,10)

// console.log( myDatecreat.getTime())


// let myTime = Date.now()

// console.log(myTime)

let arr = new Array(7,2,8,1,3,5,6,4);
let i, j, temp;
document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);
  
document.write("<br/> <br/>Before store.....<br/>");
for(i=0; i< 8; i++){
  document.write(arr[i] + "<br/>")
}

document.write(`</div>`);

 for( i=0; i<8; i++){
  for(j=0; j<7; j++){
    if(arr[j] > arr[j + 1]){
      temp = arr[j];
      arr[j]= arr[j + 1];
       arr[j + 1] = temp;
    }
  }
 }
document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);
  
document.write("<br/> <br/>Before store.....<br/>");
for(i=0; i< 8; i++){
  document.write(arr[i] + "<br/>")
}

document.write(`</div>`);


let a = 10;
let b = 20;

let add = a+b;
let sub = a-b;
let mul = a*b;
let div = a/b;
let mod = a % b;


console.log( add);
console.log( sub);
console.log( mul);
console.log( div);
console.log( mod);

let x = 10;
let y = 5;

console.log( x>y,x>y );
console.log( x<y,x<y );
console.log( x==y,x==y );
console.log( x!=y,x!=y );
console.log(x>=y,x>=y );


let z = true;
let v = false;

console.log("z AND v", z && v );
console.log("z OR v", z || v );
console.log( "NOT z"  , !z );
console.log( "NOT v"  , !v );



const newArr = new Array(1,3,2,4,5,7,6);

document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);

for(i = 0; i<7; i++){
document.write(newArr[i],"</br>");
}
document.write(`</div>`);

const myArr = new Array(1,3,2,4,5,7,6);

document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);

for(i = 0; i<7; i++){
document.write(myArr[i],"</br>");
}
document.write(`</div>`);

const anyArr = new Array("Naveed","Ahmad","Ahad","Sohaib","Umar");

document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);

for(i = 0; i<5; i++){
  document.write(anyArr[i],"</br>");
}

document.write(`</div>`);
  const sym = Symbol("key1")
    const user = {
  name: "Naveed",
  age:  21,
  email :" naveedmian",
  [sym]: "mykey1",

}
document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);
document.write(user["name"] + "</br>");
document.write(user["age" ]+ "</br>");
document.write(user["email"] + "</br>");
document.write(user[sym] + "</br>");

document.write(`</div>`);

console.log( user[sym]);
console.log(user);
const JsUser = {}
JsUser.id = "1233321"
JsUser.name = "Naveed"
JsUser.isLoggedIn = false

document.write(`
  <div style="
    width:200px;
    margin:60px auto;
    text-align:center;
    padding:10px;
    border:1px solid #444;
    font-size:18px;
    border-radius:6px;
    box-shadow:2px 8px 4px rgba(0,0,0,0.1);
  ">
`);

document.write([JsUser.name]  + "</br>");

document.write([JsUser.id]  + "</br>");

document.write([JsUser.isLoggedIn]  + "</br>");

document.write(`</div>`);

const obj1 = {1:"a",2:"b",3:"c"}
const obj2 = {4:"a",5:"b",6:"c"}

const obj3 = { ...obj1 , ...obj2 }
console.log(obj3);

const course = {
  coursename : "javasript",
  price : "9999",
  courseInstructor:"Naveed",
}
const {  courseInstructor} = course  

console.log(courseInstructor);


function addTwoNumber(number1 , number2){
  let result = number1 + number2
  return result
}
const result= addTwoNumber (6 , 10)
console.log("Result:", result)



const myUser = {
  username :  "Naveed",
  price : 999,
}
function hanleObject (anyobject){
  console.log(`user is a ${anyobject.username} and price is ${anyobject.price}`);
}
hanleObject(myUser)

function addone(num){
  return num + 1
}
 addone(10)
let score = 85;

if(score >= 90){
  document.write("Grade: A<br>");
}
else if(score >= 80){
  document.write("Grade: B<br>");
}
else if(score >= 70){
  document.write("Grade: C<br>");
}
else if(score >= 60){
  document.write("Grade: D<br>");
}
else{
  document.write("Grade: F<br>");
}

let day = Math.floor(Math.random() * 7) + 1;
let dayName;

switch(day){
  case 1: dayName = "Monday"; break;
  case 2: dayName = "Tuesday"; break;
  case 3: dayName = "Wednesday"; break;
  case 4: dayName = "Thursday"; break;
  case 5: dayName = "Friday"; break;
  case 6: dayName = "Saturday"; break;
  case 7: dayName = "Sunday"; break;
  default: dayName = "Invalid day";
}

document.write("Day Name: " + dayName + "<br><br>");


function simpleAlert() {
  alert("Enter your name");
  let name = prompt("Enter your name:");
  
  if (name === "" || name === null) {
    alert("Please enter your name");
  }
}


function anyAlert() {
  alert("Enter your name");
  let name = prompt("Enter your name:");
  
  if (name === "" || name === null) {
    alert("Please enter your name");
    
  }
}
  





// iife
( () =>{
  console.log(`adc`);  
}) ();

( (name) =>{
  console.log(`adc ${name}`);  
}) ("Naveed");


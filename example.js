// alert("hello");
// console.log("hello");
// console.log("tarun");
// console.log("tarun1");
// console.log("tarun2");


// Variables
// let, const, var
// Case sensitive
// Naming Convention -- not start with number.


/* var name = 666;
var num = 7;
var name = "noor";
*/

// let name = "Noor";
// name = "asdfghj";

// console.log("hello", name);

// const name1 = "Noor";

// console.log("hi", name1)


// Data types

// primitive and non-primitive
// primitive - num, string, boolean, symbols, null, undefined,bigInt-41258741258741n;
// Short form - nnbbssu

// non- primitive - array, objects, functions
// arr =[1,"asdfg",5]
// object = {name: "tarun", name2: "noor", num: 5}


// Operators --- 
// Arithmetic -- +, _, *, /, % ,

// let num1 = 20;
// const num3= "20";
// const num2= 20;
// const num4= 20;
// console.log(num1  + num3 )
// console.log(num1++ )
// console.log(num1++ )
// console.log(num1++ )

// console.log(num1 ===  num2)
// let num3;

// console.log(typeof (num3))

// const sum = num1 + num2;
// console.log("add=",sum);

// const sub = num1 - num2;
// console.log("Sub=", sub);

// const mul= num1 * num2;
// console.log("Multiplication is=",mul);

// const div = num2/num1;
// console.log("div is=",div);

// const mod = num1 % num2;
// console.log("mod is = ",mod);



// Assignment Operators.

// =, += , _=
// let value = 10;

// addition assignment +=
// value+=5;
// console.log(value);
// subtracion assignment -=
// value-=4;
// console.log(value);
// multiplicaton assignment
// value*=2;
// console.log(value);
// Exponentiation Assignment
// value**=2;
// console.log(value);
// Division Assignment
// value/=2;
// console.log(value);


// console.log(value+=5);  // value = value + 5;
// console.log(value-=5);  // value = value - 5;
// console.log(value*5);  // value = value * 5;
// value+=5;
// value-=5;
// value*= 5;
// value-= 20;
// console.log(value)
// const value = 10;


// Comparison Operator --- >,< ,=> ,=<, === , ==, !=, !==

// const comp =  num1 != value;
// console.log(comp);-
// const num2 = 6;
// const num3 = 3;


// Logical/conditional operator -- if, else,
// If-else
// const age=19;
// if(age>=18){
//     console.log("Can Vote");
// }else{
//     console.log("Can't Vote");
// }
// let hour=14;
// if(hour>18){
//     console.log("Good Night")
// }else if(hour<12){
//     console.log("Good Morning")
// }else{
// console.log("Good afternoon")
// }
// age>=18 ? console.log("can vote") : console.log("can't vote") //Ternary operator

// let name = "abc";
// let age = 18;
// if(name == "abc" && age == 18){
//     console.log("can drive");
// }
// let text = (age>19) ? "isMinor" : "isAdult";
// console.log(text);

// let isMember= false;
// let discount = isMember ? 0.2 : 0 ;
// console.log(discount);


// else-if
// const num=-1;
// if(num>0){
//     console.log("num is positive");
// }else if(num==0){
//     console.log("num is 0");
// }else{
//     console.log("num is negative");
// }

// ternary operator -- ?
// 

// const a = 10;
// const b = 20;
// console.log(a>5 && b> 5);

// console.log(a !== b);
// let text="5458795124";
// let min=Math.min(...text);
// let max=Math.max(...text);
// console.log("Min is :",min);
// console.log("Max is :",max);


// const num=49;
// if(num<50 && num>10){
//     console.log("YES");
// }else{
//     console.log("NO")
// }
// let cont = (num<50 && num>10) ? "Yes" : "No";
// console.log(cont);

// const value= 123;
// console.log(typeof (value));
// if(typeof (value) == "number"){
//     console.log("YES")
// }else{
//     console.log("NO")
// }

// let isLoggedin = true;
// let isAdmin = true;
// if(isLoggedin === true && isAdmin === true){
//     console.log("yes")
// }else(
//     console.log("no")
// )

// let user = "asdghk";
// console.log(user.toUpperCase())
// // console.log(user.length);
// const pass = "ABCS";
// console.log(pass);
// console.log(pass.toLowerCase());

// if(user != "" && user != null && pass.length>6 && user != undefined){
//     console.log("yes")
// }else{
//     console.log("no")
// }

// let abc = (user != "" && user != null && pass.length > 6 && user != undefined) ? "yes" : "no"; //Ternary Operator
// console.log(abc);

//Switch Case
// let day=7;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Enter value from 1 to 7")
// }

// let color = "red";
// switch (color){
//     case "red":
//         console.log("Stop");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     case "yellow":
//         console.log("Slow Down");
//         break;
//     default:
//         console.log("Invalid Color");
// }

// let month=9;
// switch(month){
//     case 12:
//     case 1:
//     case 2:
//         console.log("winter");
//         break;
//     case 3:
//     case 4:
//     case 5:
//         console.log("spring");
//         break;
//     case 6:
//     case 7:
//     case 8:
//         console.log("summer");
//         break;
//     case 9:
//     case 10:
//     case 11:
//         console.log("autumn");
//         break;
//     default:
//         console.log("unknown month");

// }
// let score=85;
// switch(true){
//     case (score>90):
//         console.log("A");
//         break;
//     case (score>80):
//         console.log("B");
//         break;
//     case (score>70):
//         console.log("C");
//         break;
//     case (score>60):
//         console.log("D");
//         break;
//     default:
//         console.log("F");

// }
// let num1= 5;
// let num2= 6;
// let operator = "*";
// switch(operator){
//     case "+":
//         console.log(num1+num2);
//         break;
//     case "-":
//         console.log(num1-num2);
//         break;
//     case "*":
//         console.log(num1*num2);
//         break;
//     case "/":
//         if(num2==0){
//             console.log("cannot divide by 0")
//         }
//         console.log(num1/num2);
//         break;
//     default:
//         console.log("invalid operator")
// }




// const name = "Tarun";

// for(let i=1; i<=100; i++){
//     console.log("name" + i + name);

// }

// const value = "asdfghj";
// console.log(value.length);

// for (let i = 0; i < 20; i++) {
//     if (i % 2 == 0) {
//         console.log(i + " " + "is even");
//     } else {
//         console.log(`${i} is odd `);
//     }
// }

// let score = 110;
// if (score >= 90 && score <= 100) {
//     console.log("A");
// } else if (score >= 80 && score < 90) {
//     console.log("B");
// } else if (score >= 70 && score < 80) {
//     console.log("C");
// } else if (score >= 60 && score < 70) {
//     console.log("D");
// } else {
//     console.log("F")
// }

// for (let i = 0; i <= 100; i++) {
//     if (i >= 90 && i <= 100) {
//         console.log(i + "A");
//     } else if (i >= 80 && i < 90) {
//         console.log(i + "B");
//     } else if (i >= 70 && i < 80) {
//         console.log(i + "C");
//     } else if (i >= 60 && i < 70) {
//         console.log(i + "D");
//     } else {
//         console.log(i + "F")
//     }
// }


// for (let i = 1; i <= 100; i++) {
//     if (i % 15 == 0) {
//         console.log(i + "FizzBuzz")
//     }
//     else if (i % 3 == 0) {
//         console.log(i + "Fizz");
//     } else if (i % 5 == 0) {
//         console.log(i + "Buzz");
//     }
// }

// const num = "49";
// let len = num.length;
// if (len == 1) {
//     let sq = num * num;
//     console.log(sq);
//     if (sq == 1) {
//         console.log("Happy Number");
//     }
// } else if (len == 2) {
//     const double = num.charAt(0) * num.charAt(0) + num.charAt(1) * num.charAt(1);
//     console.log(double);
//     if (double == 1) {
//         console.log("Happy Number");
//     }
// } else if (len == 3) {
//     const triple = num.charAt(0) * num.charAt(0) + num.charAt(1) * num.charAt(1) + num.charAt(2) * num.charAt(2);
//     console.log(triple);
//     if (triple == 1) {
//         console.log("Happy Number");
//     }
// }
// else {
//     console.log("Not a Happy Number");
// }


// const num = "153";
// console.log(num.charAt(0));
// console.log(num.charAt(1));
// console.log(num.charAt(2));
// let sq = num.charAt(0) * num.charAt(0) * num.charAt(0) + num.charAt(1) * num.charAt(1) * num.charAt(1) + num.charAt(2) * num.charAt(2) * num.charAt(2);
// if (num == sq) {
//     console.log("armstrong number");
// } else {
//     console.log("not an armstrong number");
// }
// const num = 41;


// let a = 360;
// let b = 336;

// if (a > b) {
//     if (a % b != 0) {
//         let val = a % b;
//         if (b % val == 0) {
//             console.log("GCD = " + val);
//         } else {
//             let val1 = b % val;
//             console.log("GCD  = " + val1)
//         }
//     } else (
//         console.log("GCD = " + b)
//     )
// } else {
//     if (b % a != 0) {
//         let val = b % a
//         if (a % val == 0) {
//             console.log("GCD = " + val)
//         } else {
//             let val2 = a % val;
//             console.log("GCD  = " + val2)
//         }
//     } else (
//         console.log("GCD = " + a)
//     )
// }
// let sum=0;
// for(i=1;i<=10;i++){
//     if(i%3==0 || i%5==0){
//         console.log(i);
//         sum += i;        
//     }
// }
// console.log(sum)

// const height = 160; // in cm
// const w = 62;
// const h = height / 100 //in meters
// let bmi = w / (h * h);
// console.log("bmi is = " + bmi);

// if (bmi > 30) {
//     console.log("Obesity");
// } else if (bmi > 25 && bmi <= 29.9) {
//     console.log("Overweight");
// } else if (bmi > 18.5 && bmi <= 24.9) {
//     console.log("Healthy Weight");
// } else{
//     console.log("Underweight");
// }

// const  num= 29;
// const guess = prompt("guess the number");

// if (guess == num) {
//     console.log("correct number");
// } else if (guess > num) {
//     console.log("guess lower");
// } else if (guess < num) {
//     console.log("guess higher");
// }

// let text = "String";
// // let char = text.charAt(5);
// // let char2 = text.charCodeAt(5);
// let char3 = text.at(-1);
// let char4 = text[2];
// // console.log(char);
// // console.log(char2);
// console.log(char3);
// console.log(char4);

// let text1 = "Run, run as fast as you can. Time and time again, they tried, and they tried";
// let char1 = text1.toLocaleLowerCase();
// console.log(char1.indexOf("z"));
// console.log(char1.lastIndexOf("time"));
// console.log(char1.startsWith("run"))
// // let text2 = "Text Two";
// // let char= text1.concat(text2);
// // console.log(char);

// console.log(char1.includes("a"));

// let char = text1.repeat(5);
// console.log(char)

// let val = 11;
// while (val < 10) {
//     console.log("the number is : " + val);
//     val++;
// }


// do {
//     console.log("the number is : " + val);
//     val++;
// }
// while (val < 10)

//     const a = 55;
// console.log(a);
// // const b = 24;
// // const c = a + b;
// // console.log(c);

// data(4, 2);

// function data(a, b) {
//     const sum = a + b;
//     const subs = a - b;
//     const mul = a * b;
//     const div = a / b;
//     console.log("sum of a and b  = " + sum);
//     console.log("subs of a and b  = " + subs);
//     console.log("mul of a and b  = " + mul);
//     console.log("div of a and b  = " + div);
// }

// function text(a){
//     console.log(a);
//     let data = a.charAt(0);
//     console.log(data);
//     let data2 = data.toUpperCase()
//     console.log(data2);
// }
// text("hello");


// function text(a) {
//     let char = a.toLowerCase();
//     let vowelList = "aeiou";
//     let count = 0;

//     for (let i = 0; i < char.length; i++) {
//         if (vowelList.indexOf(char[i]) !== -1) {
//             count += 1;
//         }
//     }
//     return count;
// }

// console.log(text("Alphabet"));


// function ex(a){
//     console.log(typeof(a));
// }
// ex("ASDF");
// ex(1235);
// ex(true);

// function gre(a,b){
//     if(a>b){
//         console.log(a + " is greater than "+ b);
//     }else{
//         console.log(b + " is greater than "+ a);
//     }
// }
// gre(45,22)
// gre(14,45)

// function greater(a,b,c){
//     if(a>b && b>c){ 
//         console.log(a+" is greatest");
//     }else if(b>a && b>c){
//         console.log(b + " is greatest");
//     }else{
//         console.log(c + " is greatest");
//     }
// }
// greater(39849,23984,90284);
// greater(847,347,298)

// function sum(a) {
//     count = 0;
//     current = 1;

//     while (current <= a) {
//         count += current;
//         current++;
//     }
//     return count;
// }
// console.log(sum(5));


// function search(text, letter) {
//     let index = 0;

//     while (index < text.length) {
//         if (text[index] === letter) {
//             return index;
//         }
//         index++;
//     }
//     return -1;

// }
// console.log(search("hello", "h"));


// i = 5;
// while (i >= 0) {
//     console.log(i);
//     --i;
// }
// let i = 1;
// let sum = 0;
// while(i<=10){
//     sum += i;
//     i++;
// }
// console.log(sum)

// let num = 10;
// while (num <= 20) {
//     if (num % 2 === 0) {
//         console.log(num);
//     }
//     num++;

// }
// console.log(num);

//String Methods
// let text = "Hello.World.tarun,";
// let char = text.charAt(6);
// let char = text.at(6);
// let char = text.slice(3,8);

// console.log(text.split("."));

// let text = "hello@gmail.com"

// let char = text.split("@");
// console.log(char);

// let sum = function (a, b) {
//     return a + b;
// };
// console.log(sum(4, 5));

//Function Expression
// let multiply = function (b, c) {
//     return b * c;
// };
// console.log(multiply(5,5));

// let div = function (e,f) {return e/f};

// console.log(div(30,5));


// Function Arrow
// let add = (a, b) => a + b;
// // console.log(add(55,5));

// const mul = (c, d) => c * d;

// console.log(mul(4, 5));


// function hideEmail(email) {
//     let char = email.split("@");
//     let len = char[0].length;
//     let text = "*";
//     let char2 = email.replace(char[0], text.repeat(len))
//     return char2;
// }
// console.log(hideEmail("tarun123@gmail.com"));

// // function capitalize(text){
// //     if(text != ""){
// //         return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
// //     }
// // }
// // console.log(capitalize("hElloW"));

// function getExtention(file) {
//     let char = file.split(".")
//     let val = char.length;

//     let char2 = char[val - 1]
//     return char2;
// }
// console.log(getExtention("Date.Sheet.pdf"));

// function count(text) {
//     let letters = text.replaceAll(" ", "").length;
//     let words = text.split(" ").length;
//     return ("letters : " + letters + " " + "words : " + words);
// }
// console.log(count("Lorem ipsum dolor sit amet consectetur, adipisicing elit."));


// function para(text) {
//     let char1 = text.toLowerCase();
//     let char2 = char1.replaceAll(" ", "-");

//     return char2;
// }
// console.log(para("Robin Singh from USA"));


// function repeat(text, val) {
//     let count = "";
//     for (let i = 0; i < val; i++) {
//         count += "Ha!";
//     }
//     return count;
// }
// console.log(repeat("ha", 2));

// function format(value) {
//     let val = value.toString();
//     if (val.length == 1) {
//         if (val == 1) {
//             console.log(value + "st");
//         } else if (val == 2) {
//             console.log(value + "nd");
//         } else if (val == 3) {
//             console.log(value + "rd");
//         } else {
//             console.log(value + "th");
//         }
//     } else if (val.length == 2) {
//         let splittedValue = val.split('');
//         console.log(splittedValue);
//         let lastIndex = splittedValue[1];
//         console.log(lastIndex);

//         if (lastIndex == 1) {
//             console.log(value + "st");
//         } else if (lastIndex == 2) {
//             console.log(value + "nd");
//         } else if (lastIndex == 3) {
//             console.log(value + "rd");
//         } else {
//             console.log(value + "th");
//         }
//     }

// }
// console.log(format(52));
// console.log(format(2));
// console.log(format(3));
// console.log(format(4));
// console.log(format(9));


// Objects
// const person = {
//     firstname: "Tarun",
//     lastname: "Kumar",
//     age: 22,

// }
// console.log(person.age);

// let name = ["tarun", "ritik", "asdfghj", 8, null];
// console.log(typeof (name));

// let newName = name[3] = 10;
// console.log(newName)

// let newName1 = name[0] = "abcde";
// console.log(newName1);

// let val = name[5] = "qwerty";
// console.log(name);

// let val2 = name.push("data");
// let val3 = name.unshift("data1");

// let val4 = name.pop();
// let val5 = name.shift();

// let person = ["firstname", "lastname"];

// let joinedArray = name.join(" "); //Array to String into a single value
// console.log(joinedArray)
// console.log(name)

// console.log(name.includes("tarun"));
// console.log(name.indexOf("qwerty"));

// let slice = name.slice(0,4);
// console.log(slice);
// // console.log(name);

// let splice = name.splice(0,2,"tarun","tarun2");
// console.log(splice);
// console.log(name)



// let num1 = [12, 54, 98, 445, 25, 45, 33, 67];
// let num2 = [15, 28, 36, 87, 54, 68, 54, 115, 78, 980];

// console.log(num1)
// console.log(num2)

// // let val = num1.concat(num2);
// // console.log(val);

// console.log(num1.reverse());
// console.log(num1);



// let num = [5,8,12,9,7,3,7,5,4]
// let char = ["book","desk","laptop","monitor","mobile"];

// console.log(char.sort());
// console.log(num.sort());
// console.log(num.sort((a,b)=> {return b-a}));


// let arr1 = ["red", "blue", "orange", "pink", "white", ["blue", "tale", ["dfgh", "fg"]], "blue", ["indigo", "brown"]];
// console.log(arr1);
// arr1.flat(Infinity);
// console.log(arr1.flat(Infinity));


// console.log(arr1.length);
// let newArr = arr1.toString();
// console.log(newArr);

// console.log(arr1.at(2)); //same as arr[2]
// console.log(arr1[2]);


// // Join
// let newArr2 = arr1.join("-");
// console.log(newArr2);

// // POP
// arr1.pop();
// console.log(arr1);

// // PUSH
// arr1.push("black");
// console.log(arr1);

// // Shift
// arr1.shift();
// console.log(arr1)

// // Unshift
// arr1.unshift("yellow")
// console.log(arr1)

// // isArray
// console.log(Array.isArray(arr1));

// // concat
// let val = arr1.concat(arr2);
// console.log(val);

// // flat
// let Arr5 = arr1.flat();
// console.log(Arr5);


// // Slice
// let slice = arr1.slice(0, 2);
// console.log(slice);

// // Splice
// let splice = arr1.splice(0, 2, "violet", "magenta");
// console.log(splice)
// console.log(arr1)

// IndexOf
// let index = arr1.indexOf("blue");
// console.log(index);


// LastIndexOf
// let lastindex = arr1.lastIndexOf("blue")
// console.log(lastindex);

// includes
// console.log(arr1.includes("white"));

// let arr2 = [27, 28, 30, 40, 42, 35, 30];

// sort 
// let sorted = arr2.sort((a, b) => { return a - b })
// console.log(sorted)


// find - first 
// let first = sorted.find(find);

// function find(value, index, array) {
//     return value > 30;
// }
// console.log(first)


// find - last
// let last = arr2.findLast(value => value > 40);
// console.log(last)


// // findIndex
// let index = arr2.findIndex(find);

// function find(value, index, array) {
//     return value > 45;
// }
// console.log("index is : " + index + " value is : " + sorted[index]);

// sort
// let sortedArray = arr1.sort();
// console.log(sortedArray)


// const letters = [9, 5, 20, 200, 50, 567, 5, 5];
// const fors = letters.forEach((element, index) => {

//     console.log(index, element);
// })

// letters.copyWithin(target, start, end); 
// letters.copyWithin(6, 0, 1); 
// console.log(letters); 

// letters.map((value)=> console.log(value * 40));


// const data = letters.filter((value)=> value >=200);
// console.log(data);

// const data1 =  letters.reduce((acc, cur)=> acc * cur);
// console.log(data1)


// 0 initial,
// 90 acc
// 0 + 90 = 90 acc ;
// 90 + 50 = 140 acc;
// 140 + 90= 230;
// 230 + 200 = 430;
// 430 + 50 = 480;
// 480 + 567 = 1047;
// 1047 + 45 = 1092

//   const data = letters.find((value)=> value > 10)
//   console.log(data)


// Swap Case in String
// console.log(swap("CaB"));


// function swap(text) {
//     let LOWER = "abc";
//     let UPPER = "ABC";
//     let val = [];

//     // for (let i = 0; i < text.length; i++) {
//     if (LOWER.indexOf(text[0]) !== -1) {
//         val.push(text[0].toUpperCase());
//     } else if (UPPER.indexOf(text[0]) !== -1) {
//         val.push(text[0].toLowerCase());
//     }
//     if (LOWER.indexOf(text[1]) !== -1) {
//         val.push(text[1].toUpperCase());
//     } else if (UPPER.indexOf(text[1]) !== -1) {
//         val.push(text[1].toLowerCase())
//     }
//     if (LOWER.indexOf(text[2]) !== -1) {
//         val.push(text[2].toUpperCase());
//     } else if (UPPER.indexOf(text[2]) !== -1) {
//         val.push(text[2].toLowerCase());
//     }
//     // }

//     return val;
// }


// let arr = [15, 21, 87, 30, 257, 19, 12];

// let val = arr.every((value) => value > 12);
// console.log(val);

// let val2 = arr.some((value) => value > 22);
// console.log(val2);

// arr.sort(); //Alphabetically Sort 
// console.log(arr);
// arr.sort(function (a, b) { return b - a }); // Numerically Sort
// console.log(arr);

// console.log(Math.min.apply(null, arr));
// console.log(Math.max.apply(null, arr));

// arr.map((value) => console.log(value));
// let char = arr.filter((value) => {return value > 20});
// console.log(char)

// let char = arr.reduce((acc, cur)=> acc + cur);
// console.log(char);

// let text = "ABCDEF"
// let arr2 = Array.from(text);
// console.log(arr2);

// let cars = ["BMW", "Volvo", "Audi"];

// //for of
// let text = "";
// for (let x of cars) {
//     text += x + ",";
// }
// console.log(text);


// let arr2 = ["monitor", "laptop", "mobile"];
// let keys = arr2.keys();

// let text = "";
// for (let x of keys) {
//     text += x + "\n";
// }
// console.log(text);

// let ent = arr2.entries();
// let text = "";
// for (let x of ent) {
//     text += x + "\n"
// }
// console.log(text);
// let newArr = arr2.with(2, "Mobile");
// console.log(newArr);

// console.log(arr)
// const arr5 = [...arr,...arr2]
// console.log(arr5);

// let minimum = Math.min(...arr)
// console.log(minimum);

// console.log(arr)

// let a, rest;
// [a, ...rest] = arr;
// console.log(rest)
// console.log(arr);




// Task: Filter the inventory to find all items that belong to the "Electronics" 
// category, are currently in stock, and cost less than $500.
// const product = [
//     { name: "Laptop", category: "Electronics", price: 999, inStock: true },
//     { name: "Headphones", category: "Electronics", price: 150, inStock: true },
//     { name: "Coffee Maker", category: "Appliances", price: 80, inStock: true },
//     { name: "Smartwatch", category: "Electronics", price: 250, inStock: false }
// ];

// let filter = product.filter((product) =>
//     product.category == "Electronics" && product.inStock == true && product.price < 500
// )
// console.log(filter);



// Task: Calculate the total price of all items in the cart, taking into account the quantity of each item purchased.
// const cart = [
//     { item: "Book", price: 15, quantity: 2 },
//     { item: "T-Shirt", price: 25, quantity: 1 },
//     { item: "Socks", price: 5, quantity: 3 }
// ];

// let total = cart.reduce((acc, cur) => {
//     return acc + (cur.price * cur.quantity)
// }, 0)
// console.log(total);


// Tasks:Check if every task in the project is completed (status === 'done').
// Check if at least one task is marked as high priority (priority === 'high')
// const projectTasks = [
//     { id: "T1", status: "done", priority: "low" },
//     { id: "T2", status: "done", priority: "high" },
//     { id: "T3", status: "in-progress", priority: "medium" }
// ];
// const status1 = projectTasks.every(task => task.status === "done")
// console.log(status1);

// const status2 = projectTasks.some(task => task.priority === "high")
// console.log(status2);


// // Task: Take a list of transactions, filter out only the "income" items, 
// extract their amounts, and calculate the total net income.
// const transactions = [
//     { id: 101, type: "income", amount: 500 },
//     { id: 102, type: "expense", amount: 50 },
//     { id: 103, type: "income", amount: 1200 },
//     { id: 104, type: "expense", amount: 300 }
// ];

// const list = transactions.filter(tr => tr.type === "income").map(tr => tr.amount).reduce((acc, cur) => acc + cur, 0);
// console.log(list);


// const arr = [2, 5, 4, 2, 1, 5, 6, 4, 5, 5, 1]

// function duplicates(a) {
//     out = []
//     obj = {};

//     for (let i = 0; i < a.length; i++) {
//         obj[a[i]] = 0;
//     }
//     for (let x in obj){
//         out.push(x);
//     }
//     return out;
// }

// console.log(duplicates(arr));
// obj = {0,0,0,0,0}
// key = {1,2,4,5,6}



// function removeDuplicates(arr) {
//     let unique = [];
//     let seen = [];

//     arr.forEach(item => {
//         let lower = item.toLowerCase();
//         if (!seen.includes(lower)) {
//             seen.push(lower);
//             // console.log("seen",seen)
//             unique.push(item);
//             // console.log("unique",unique)
//         }
//     });

//     return unique;
// }

// console.log(removeDuplicates(["Apple", "Banana", "Apple","apple"])); 



// color = ["Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow ", "Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow "];
// console.log(color.indexOf("Orange"));
// console.log(color.lastIndexOf("Orange"));
// color.forEach((element, i) => {
//     if (i == 0) {
//         console.log(`${i + 1}st choice is ${color[i]}`)
//     } else if (i == 1) {
//         console.log(`${i + 1}nd choice is ${color[i]}`)
//     } else if (i == 2) {
//         console.log(`${i + 1}rd choice is ${color[i]}`)
//     } else if (i > 2) {
//         console.log(`${i + 1}th choice is ${color[i]}`)
//     } else if(i>9){
//         let splitted = i.split('');
//         splitted[1]
//     }
// });
// const userFiled = {};
// // const value = "";
// // falsy - 0 , -0, "", null, undefined, false,NaN, bigIn0

// if(userFiled){
//     console.log("the value is truthy");
// }else{
//     console.log("the value is falsy");
//     alert("Please fill the value")
// }

// const sum = 5 + "1";
// const sub =" 5 - 1";
// const mul = 5 * "1";
// console.log("sum", sum);
// console.log("sum", sub);
// console.log("sum", mul);
// console.log("sum", typeof(Number(sum)));
// console.log("sum", typeof(sub));


// let students = {
//     name: "Tarun",
//     age: 21,
//     course: "Web development",
//     isGraduated: false,
//     fn1: function () {
//         console.log(`${this.name}`);
//     }

// }
// console.log(students)
// for(let x in students){
//     console.log(x + students[x]);
// }

// console.log(Object.keys(students));
// console.log(Object.values(students));
// console.log(students.fn1())

// delete students.age;
// console.log(Object.entries(students).flat(Infinity));

// console.log(students.hasOwnProperty("age"));
// console.log(students.hasOwnProperty("Age"));
// console.log(students.hasOwnProperty("fn2"));

// const person = {
//     firstname: "Tarun",
//     lastname: "Kumar",
// }

// const person2 = {
//     age: 20,
//     middlename: "singh",
//     lastname: "asdfg",
// }
// console.log(Object.assign(person, person2))
// console.log(person)

// Object.freeze(person2);
// delete person2.lastname;
// person2.age = 21;
// console.log(person2);

// Object.seal(person2);
// person2.age = 21;
// delete person2.lastname;
// person2.batch = "2nd";

// console.log(Object.keys(person2).length);


// let a = 11;
// function add(a){
//     console.log(a+1);
// }

// let num = [1, 5, 8, 5, 2, 4, 6, 3, 1, 1, 5, 1, 5]

// const letters = new Set(num);
// let text = "";
// for (const x of letters) {
//     text += x;
// }
// console.log(text)
// console.log(letters)


// const fruits = new Map([
//     ["apples", 500],
//     ["bananas", 300],
//     ["oranges", 200]
// ])
// let numb = fruits.get("bananas");
// console.log(fruits.has("appples"))
// fruits.set("grapes",150)
// console.log(fruits.size)


// let text5 = "100, 1200, 10000";
// let char = /\d{4}/g;
// let result = text5.match(char)
// console.log(result);

// let x = "1245";
// let y = parseInt(x);
// console.log(typeof(y))

// let person6 = {
//     firstname : "asdfg",
//     lastname: "qwerty",
// }

// let {firstname,lastname} = person6;
// console.log(firstname)

// let arr = [250, 400, 150, 800, 95];
// let highest = Math.max(...arr)
// console.log("Highest expense is : " + highest);

// let sum = arr.reduce((acc, cur) => acc + cur);
// console.log("Total Expense is : "+ sum)

/* Given an array of ages [14, 22, 18, 35, 12, 40], write a script that filters 
out anyone under the age of 18, and then multiplies the remaining adult ages by 2.*/
// let age = [14, 22, 18, 35, 12, 40];
// let underage = age.filter((value)=> value<18);
// console.log(underage);
// let overage = age.filter((value)=> value>18);
// let double = overage.map((value)=> value*2);
// console.log(double)


/*Write a function called updateStock(productObj, newQuantity) that takes a product object 
(e.g., { name: "Laptop", stock: 5 }) and updates its stock value by adding the newQuantity to it.*/

// function updateStock(productObj, newQuantity) {
//     let newObj = productObj;
//     let updatedObj = newObj.stock = newQuantity;
//     return updatedObj;
// }
// const product = { name: "Laptop", stock: 8 };
// console.log(updateStock(product, 9))
// console.log(product)


// const arr = [1, , 34];
// const arr1 = [1,2];
// console.log([...arr])

// const [a, b] = arr;

// console.log(a,b)

// const duplicatedArr = [...arr];

// duplicatedArr.push(80)

// console.log("real value",arr);
// console.log("duplicatedArr value",duplicatedArr);


// function sum(a,b = 7){
// console.log(a);
// console.log(b);
// }

// sum(3,4);


// const colors = ["red", "blue", "green", "yellow"];
// const [first, ...others] = colors;

// const original = { name: "Sam", skills: { code: "JS", design: "CSS" } };
// const clone = { ...original };

// clone.skills.code = "Python";
// clone.name = "Alex";

// console.log(original.skills.code);
// console.log(original.name);


// const defaults = { role: "guest", status: "active" };
// const update = { role: "admin" };

// const user = { ...defaults, ...update ,  role: "super-admin"};

// console.log(user);


// function processUser(username, ...roles ) {
//   return `${username} is ${roles.join(", ")}`;
// }

// console.log(processUser("Chris", "admin", "editor"));


// const employee = {
//   id: 101,
//   info: { city: "Delhi", zip: 110001 },
//   department: "Tech"
// };

// const { info: { city }, ...remaining } = employee;
//  console.log("city=",city);
//  console.log("rest",remaining);


// const arr = ["laptop", "mobile", "tablet"];
// const arr1 = [...arr];

// arr1.push("desk");
// console.log(arr);
// console.log(arr1);

const person = { name: "tarun", age: 21 };
// const person1 = { lastname: "asdfg" };

// const newPerson = { ...person, ...person1 };
console.log(person)

// function sum(...rest){
//     return rest.reduce((total,num)=> total+num,0)
// }
// console.log(sum(5,10,45,4,0,77,15))

const marks = [42, 68, 57, 59, 85, 94, 85, 76, 42, 36, 48]
// const min = Math.min(...marks);
// const max = Math.max(...marks);
// console.log(min)
// console.log(max)


// const olympics = ["USA","China","Japan","France","Australia"];
// const[gold,silver,...others] = olympics;
// console.log("Gold : ",gold);
// console.log("Silver : ",silver);
// console.log("Bronze : ",others);

// console.log(4 + true);


// export default marks;

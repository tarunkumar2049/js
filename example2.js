// "https://jsonplaceholder.typicode.com/posts"
// "https://dummyjson.com/products"


// Asynchronous 
// function display(){
//     console.log("A")

//     setTimeout(()=>{console.log("B")},3000)

//     console.log("C")

// }
// display();


// Promise states

/*
Pending
fullfiled
rejected
*/
// Forgetting await gives you a promise instead of data.


// async function getData() {
//     const value = await fetch("https://dummyjson.com/products");
//     const data = await value.json();
//     console.log("value", data);
// }
// getData();  

// fetch("https://jsonplaceholder.typicode.com/posts")
//     then((val) => val.json()). // fullfilled or rejected value passed to this then 
//     then((data) => console.log("value", data)). // converted json value passed into this json 
//     catch((error) => console.log("error", error)); 

// async function getData() {
//     try {
//         fetch("https://jsonplaceholder.typicode.com/posts").
//         then((val) => val.json().
//         then((data) => console.log("value", data)));
//     }
//     catch (error) {
//         console.log("Error", error);
//     }
// }
// getData();

// async function getData(){
//     fetch("https://jsonplaceholder.typicode.com/posts").
//     then((val)=> val.json()).
//     then((data)=> console.log(data));
// }   
// getData();



//Promise all
// async function getData() {
//     try {
//         const [productRes, postRes] = await Promise.all([
//             fetch("https://jsonplaceholder.typicode.com/posts"),
//             fetch("https://dummyjson.com/products")
//         ]);
//         const product = await productRes.json();
//         const post = await postRes.json();
//         console.log("product", product, "post", post)
//     }
//     catch (error) {
//         console.log("error", error)
//     }
// }
// getData();

// async function getData(){
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts")
//     const data = await res.json();
//     console.log(data)
// }


// (function sum(){
//     console.log("hello");
// })()

import marks from "./example.js"
console.log("m",marks);


// console.log(true  + 1);
console.log("a" * 5);

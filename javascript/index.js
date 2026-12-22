// function greet(){
//     console.log("hi");
// }
// greet();
// function sum(n1,n2){
//     return(n1+n2);
// }
// console.log(sum(9,0));

// function sum(...n){
//     let s=0;
//     for(let num of n)
//         {
//             s+=num;
//         }
//     console.log(s) ;   
// }
// sum(0,9,8);
// sum(100233,40005,689898989);


// const mult=(x,y)=>x*y;
// console.log(mult(9,0));


// (function greet(){
//     console.log("hi");
// })();

// (()=>{
//     console.log("hi");
// })();


//callback function
// function time(){
//     console.log("i will be home by 5pm");
// }
// function meet(){
//     console.log("i m goig to meet my friend");
// }
// function notFound(){
//     console.log("im not at home");
//     meet(); 
//     time();  // yrh hard code kiya
//     console.log("go to neighbours home");
//     console.log("stay safe");
// }
// notFound();


//instead aap callback use kro
// function time(){
//     console.log("i will be home by 5pm");
// }
// function meet(){
//     console.log("i m goig to meet my friend");
// }
// function notFound(callback1,callback2){
//     console.log("im not at home");
//    callback1();
//    callback2();
//     console.log("go to neighbours home");
//     console.log("stay safe");
// }
// notFound(meet,time);

//forEach




// const arr=[10,20,"dr","raina",60];
// arr.forEach((number,i,arr)=>{
//     console.log(number,i,arr);
// });


// console.log("Start");

// // setTimeout takes a callback function and executes it after 2 seconds
// setTimeout(() => {
//     console.log("Data loaded from server!");
// }, 2000);

// console.log("End");

// // Output Order:
// // 1. Start
// // 2. End
// // 3. Data loaded from server! (after 2 seconds)



//filter 
// const arr=[{name:"dr",age:"18"},
//     {name:"raghav",age:26},
//     {name:"mni",age:30},
//     {name:"nanu",age:29}]
// const adults=arr.filter((people)=>people.age>18);
// console.log("these people are adults",adults);


// const arr=['a','b','a','b','c'];
// const unique=arr.filter((elements,indx,arr)=>arr.indexOf(elements)===indx);
// console.log(unique);

//map
// const arr=[1,2,3,4,5,6];
// const double=arr.map(no=>no*2);
// console.log(double);

//this is an example of map how to use it in real life
// const arr=[{name:"tea" ,price:90,sno:1},
//     {name:"socks",price:100,sno:2},
//     {name:"uno",price:180,sno:3},
//     {name:"soap",price:200,sno:4},
//     {name:"rajma",price:400,sno:5},
//     {name:"rice",price:2000,sno:6},
//     {name:"skincare",price:500,sno:7}
// ];
// const product=arr.filter(elements=>elements.price>100).sort((a,b)=>b.price-a.price).map((material)=>({name:material.name,price:material.price}));
// console.log(product);

//reduce
// const numbers = [10, 20, 30, 40];

// // Summing numbers with an initial value of 0
// const totalSum = numbers.reduce((accumulator, currentValue) => {
//   return accumulator + currentValue;
// }, 0);

// console.log(totalSum); // Output: 100



// Empty Set
// const emptySet = new Set();

// // Initialized with an iterable (like an Array or String)
// const numberSet = new Set([1, 2, 3, 3, 4]); // Result: Set(4) { 1, 2, 3, 4 }
// const stringSet = new Set("hello");         // Result: Set(4) { 'h', 'e', 'l', 'o' }
// console.log(numberSet);
// console.log(stringSet);
// numberSet.add(10);
// console.log(numberSet);
// console.log(numberSet .has(20));
// numberSet.delete(2);
// console.log(numberSet);

// console.log(numberSet.size);



//map(key-value)
// const m1=new Map([["ram" ,3],
// [[10,20,3],true]]);
// console.log(m1);
// m1.set("dr",10);

// console.log(m1);
// for(let [key,value] of m1){
//     console.log(key,":",value);
// }


//callback hell
// setTimeout(()=>{
//     console.log("1");
//     setTimeout(()=>{
//         console.log("2");
//         setTimeout(()=>{
//             console.log("3");
//             setTimeout(()=>{
//                 console.log("4");
//                 setTimeout(()=>{
//                     console.log("5");
//                 },1000)
//             },1000)
//         },1000)
//     },1000)
// },1000)

//callback fuction here map is used to double the numbers in the array and return a new array with the doubled values. The function fun is defined to take a number n and return its double (n*2). The map method applies this function to each element in the num array, resulting in a new array num2 that contains the doubled values. Finally, the console.log statement prints the new array num2 to the console.
// const num=[1,2,3,4,5,6,7,8,9,10];
// const num2=num.map(fun);
// function fun(n){
//     return n*2;
// }
// console.log(num2);

//callback function here filter is used to filter the even numbers from the array and return a new array with the even values. The function fun is defined to take a number n and return true if it is even (n%2==0) and false otherwise. The filter method applies this function to each element in the num array, resulting in a new array num2 that contains only the even values. Finally, the console.log statement prints the new array num2 to the console.
// const num=[1,2,3,4,5,6,7,8,9,10];
// const num2=num.filter(fun);
// function fun(n){
//     return n%2==0;
// }
// console.log(num2);

//callback function here reduce is used to sum the numbers in the array and return a single value. The function fun is defined to take two numbers a and b and return their sum (a+b). The reduce method applies this function to each element in the num array, resulting in a single value that is the sum of all the elements. Finally, the console.log statement prints the sum to the console.
// const num=[1,2,3,4,5,6,7,8,9,10];
// const sum=num.reduce(fun);
// function fun(a,b){
//     return a+b;
// }
// console.log(sum);    

//callback function here sort is used to sort the numbers in the array in ascending order. The function fun is defined to take two numbers a and b and return a negative value if a is less than b, a positive value if a is greater than b, and zero if they are equal. The sort method applies this function to each pair of elements in the num array, resulting in a new array that is sorted in ascending order. Finally, the console.log statement prints the sorted array to the console.
// const num=[10,9,8,7,6,5,4,3,2,1];
// const num2=num.sort(fun);
// function fun(a,b){
//     return a-b;
// }
// console.log(num2);

//callback for ASYNCronous programming
// console.log("Start");

// // Simulating an asynchronous operation using setTimeout
// setTimeout(() => {
//     console.log("Data loaded from server!");
// }, 2000);

// console.log("End");


//callback hell is used when we have multiple nested callbacks, which can make the code difficult to read and maintain. It often occurs in asynchronous programming when we have a series of dependent operations that need to be executed in a specific order. Each operation is wrapped in a callback function, leading to a pyramid-like structure of nested callbacks. This can make the code hard to follow and debug, as it becomes increasingly complex with each level of nesting. To avoid callback hell, developers often use techniques like Promises or async/await to handle asynchronous operations more cleanly and maintainably.
// function placeorder(){
//     console.log("order placed, please wait");
// }
// function orderprep(){
//     setTimeout(()=>{
//         console.log("order prepared");
//     },2000)
// }
// function deliverorder(){
//     setTimeout(()=>{
//         console.log("order delivered");
//     },4000)
// }
// placeorder();
// orderprep();
// deliverorder();
//here different timeouts are used to simulate the time taken for each step in the order process. The order preparation takes 2 seconds, and the delivery takes 4 seconds. The console.log statements indicate the progress of the order at each step.
//instead we can use callback functions to ensure that each step is executed in the correct order, even if they take different amounts of time. This way, we can avoid callback hell and make the code more readable and maintainable
//  function placeorder(callback){
//     console.log("order placed, please wait");
//     callback();
// }
// function orderprep(callback){
//     setTimeout(()=>{
//         console.log("order prepared");
//         callback();
//     },1000)
// }
// function deliverorder(){
//     setTimeout(()=>{
//         console.log("order delivered");
       
//     },1000)
// }
// placeorder(()=>{
//     orderprep(()=>{
//         deliverorder();
//     })
// });


//promises
// let a=fetch("https://api.github.com/users");
// console.log(a); // Promise { <pending> }
// a.then((value)=>{
//     console.log(value);})// Promise { <fulfilled>: Response } but we need to convert the response to JSON format to access the data. We can do this by chaining another .then() method to the promise, which will take the response and return a new promise that resolves to the JSON data. Finally, we can log the JSON data to the console.
// a.then((value)=>{
//     return value.json();//without json we get bytestream object but with json we get the data in json format
// }).catch((error)=>{
//     console.log("error occured",error);
// })

//in this way we learned how to consume promises
// fetch("https://api.github.com/usrs").then((response)=>{
//         return response.json();
//     }).then((data)=>{
//         const parent=document.getElementById("first");
    
//         for(let i=0;i<data.length;i++)
//         { const image = document.createElement("img");
//         image.src = data[i].avatar_url;
//         image.style.height="100px";
//         image.style.width="100px";
//         parent.append(image);
//         }

//     })
//     .catch((error)=>{
//         const parent=document.getElementById("first");
//         parent.textContent="Error occurred while fetching data: " + error.message;
//     })



//now we will learn how to create our own promises and how to consume them
// const p1=new Promise((resolve,reject)=>{
//     // resolve("promise resolved");
//     reject("promise rejected");
// })
// p1.then((value)=>{
//     console.log(value);
// }).catch((error)=>{
//     console.log(error);
// })

//now we will learn how to chain promises
// 1. Return a Promise instead of accepting a callback
// function placeOrder() {
//     console.log("order placed, please wait");
//     return Promise.resolve(); // Resolves instantly
// }

// function orderPrep() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("order prepared");
//             resolve(); // Signals this step is done
//         }, 1000);
//     });
// }

// function deliverOrder() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("order delivered");
//             resolve(); 
//         }, 1000);
//     });
// }

// // 2. Chain them vertically using .then()
// placeOrder()
//     .then(() => orderPrep())   // Flattened chain: no nesting!
//     .then(() => deliverOrder());


 
function checkSeats(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const seatsAvailable = true; // Try changing to false to test Case 2
            if(seatsAvailable){
                console.log("Seats are available!"); // Added a log to see progress
                resolve("seats are available");
            }
            else{
                reject("seats are not available");
            }
        },1000)
    })
}

function payment(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{ // Fixed: changed 'serTimeout' to 'setTimeout'
            const accountBalance = 1000; // Try changing to 100 to test Case 3
            const ticketPrice = 500;
            if(accountBalance >= ticketPrice){
                console.log("Payment successful!"); // Added a log to see progress
                resolve("payment successful");
            }
            else{
                reject("insufficient balance");
            }
        },1500)
    })
}

function sendTicket(){
    // Fixed: properly wrapped the timer in a new Promise structure
    return new Promise((resolve) => {
        setTimeout(()=>{
            console.log("ticket sent to your email");
            resolve(); // Signals this final step is completely done
        }, 500)      
    })
}

// Your execution chain is perfect!
checkSeats()
    .then(() => payment())
    .then(() => sendTicket())
    .catch((error)=>{
        console.log("❌ Error occurred:", error);
    });

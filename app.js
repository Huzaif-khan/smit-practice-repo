// alert ("Hello");
// document.writeln('hello, buddy')
// console.log('hello huzaif khan')
// var name = "Muhammad Huzaif"
// console.log (name);


// Method of Strings:

// `` ===>  backtick
// "" ===>  double inverted commas
// '' ===>  single inverted commas

// var scrape = "I need a Bottle's cape."
// var scrape = `I need a Bottle's cape.`
// var scrape = 'I need a Bottles cape.'



// Concatenation (from easier option):

// var firstName = "Muhammad"
// var lastName = "Huzaif"
// var address = "Main Street"

// document.writeln(`Hi my name is ${firstName} ${lastName} and My Address is ${address}.`)


// Operators
// +=, -=, /=, *=, ++, --, %:


// let wallet = 50;

// wallet += 50;   addition + reassign
// wallet -= 50;   subtraction + reassign
// wallet /= 50;   division + reassign
// wallet *= 50;   muliplication + reassign

// % modulos practice:

// const slices = 10;
// const children = 4;
// const amount = slices % children;

// console.log(amount);     Ans is 2;


// Typeof Operator: its is use to check the type of the variable.

// var name = "Huzaif Khan"
// console.log(typeof name);

// let number = 30;
// console.log(typeof number);

// Prompts

// let info = prompt("Your species?", "human");
// console.log(info);


// if and else Statement:

// var name = prompt("Whats your name?");
// if (name == "huzaif") {
//     document.writeln("Hello Huzaif.")
// }
// else {
//     document.writeln("Invalid user");
// }


// Comparison Operators:

// let name = prompt("whats your name??")

// if (name == "huzaifkhan" || name == "") {
//     alert("Hello Huzaif")
// } else {
//     alert("wrong credentials")
// }

// let input = prompt("whats your number??")

// if (input == 10 || input == "") {
//     alert("Hello Huzaif")
// } else {
//     alert("wrong credentials")
// }

// var number = prompt("input a number")

// if (number >= 10) {
//     document.writeln("correct")
// }else {
//     alert ("wrong number")
// }


// if...else and else if statement:


// if...else:

// if (prompt("Enter your email..") === "huzaifkhan127@gmail.com") {
//     if (prompt("Enter your Password..") == 12345) {
//         document.writeln("Welcome Shapatar")
//     } else {
//         document.writeln("chal be nikal")
//     }
// } else {
//     alert("Wrong Email");
// }


// else if:

// if (prompt("khana khao ge..?") === "haan") {
//     var selection = prompt("khane me biryani, korma aur karahi he kiya kao ge..?")
//     if (selection == "biryani") {
//         alert("ami dost biryani khaye ga")
//     } else if (selection == "korma") {
//         alert("ami dost korma khaye ga..")
//     } else if (selection == "karahi") {
//         alert("ami dost karahi khaye ga..")
//     }

// } else {
//     alert("chal sahi he");
// }


// if...else:

// let email = prompt("Enter your email..?", "Huzaifkhan@gmail.com")

// if (email == "Huzaifkhan@gmail.com") {
//     let password = prompt("Enter your password..", "123")
//     if (password == 123) {
//         document.writeln("Welcome shapatar boy")
//     } else {
//         alert("Wrong password..")
//     }
// } else {
//     alert("Wrong Email..")
// }


// && and || Operator

// var isBlind = prompt("Are you blind?");
// var age = +prompt("what is your age?");

// console.log(typeof age, "===> age")

// if (age >= 18 && isBlind == "no") {

//     document.writeln("you are eligible");
// } else {

//     alert("you are not eligible")

// }

// var number = age + 20;
// console.log(number);


// Arrays ===>> []

// let students = ["hamza", "huzaif", "ali", "furqan"];
// console.log (students[2]);

// // var std = students[2];
// // document.writeln(std);
// console.log (students);
// console.log (students.length);


// students[2] = "shoaib";

// document.writeln(students);


// Functions 

// simple function

// function playMusic() {

//     console.log("play the music plz");
//     console.log("play the music plz");
//     console.log("play the music plz");
// };

// console.log(playMusic());


// Dynamic function 

// function music(songs) {
//     console.log(`play the ${songs} music plz`)
//     console.log(`play the ${songs} music plz`)
//     console.log(`play the ${songs} music plz`)
// }

// music(`pasoori`);

// let guest = prompt(`Tells us your name please..?`)
// function welcome(name) {
//     document.writeln(`welcome dear ${name}`)
// }

// welcome(guest);


// return keyword:   jo bhi value main return krunga, woh wahaan jaayegi jahan function call ho rha hoga. 

// function calculator(num1, num2) {

//     return num1 + num2

// }
// let calculatedValue = calculator(5, 9)

// console.log (calculatedValue);



// Method of Array:


// .push() 

// let restaurantMenu = [`korma`,`karahi`,`biryani`,`tikka`];
// restaurantMenu.push(`kabab`,`coffeee`);
// console.log(restaurantMenu);

// .pop()


// let restaurantMenu = [`korma`, `karahi`, `biryani`, `tikka`];
// restaurantMenu.pop()
// console.log(restaurantMenu)


// .shift()

// let restaurantMenu = [`korma`, `karahi`, `biryani`, `tikka`];
// restaurantMenu.shift()
// console.log(restaurantMenu)


// .unshift()

// let restaurantMenu = [`korma`,`karahi`,`biryani`,`tikka`];
// console.log(restaurantMenu)
// restaurantMenu.unshift(`nihari`,`beef`)
// console.log(restaurantMenu);


// .slice()

// let restaurantMenu = [`korma`,`karahi`,`biryani`,`tikka`];
// console.log(restaurantMenu);
// let restaurant = restaurantMenu.slice(0, 2)
// console.log(restaurant);

// .splice()

// let restaurantMenu = [`korma`,`karahi`,`biryani`,`tikka`];
// console.log(restaurantMenu);
// restaurantMenu.splice(0, 0, `huzaif`,`khan`)
// console.log(restaurantMenu)

// for (var num =1; num < 10; num++) {
// console.log(`hello buddy`);
// console.log(`hello`)

// };

// nested for loops:


// var restaurantFood = [`biryani`, `korma`, `karahi`];
// var restaurantDrinks = [`pakola`, `colaNext`, `mint lemonade`];

// for (i = 0; i < restaurantFood.length; i++) {
//   for (j = 0; j < restaurantDrinks.length; j++) {

//   document.writeln(`hum de rahey hn apko...` + restaurantFood[i] + `ek free drink k sath, jis ka nam he ` + restaurantDrinks[j] + `</br>` )

// }     
// }


// Objects:


// var student = {
//    name: `usman`,
//    fatherName: `iqbal`,
//    age: 17,
//    batch: 18,

// };

// Array of Objects:

// var students = [{
//   name: `imran`,
//   fatherName: `salman`,
//   age: 17,
//   batch: 18,
// }, {

//   name: `imaran`,
//   fatherName: `qamar`,
//   age: 15,
//   batch: 14,
// }, {

//   name: `shafeeq`,
//   fatherName: `iqbal`,
//   age: 16,
//   batch: 19,
// }
// ];



// Switch case:

// var name = prompt(`whats your name?`)

// switch (name) {

//   case "abdullah":
//     console.log(`welcome adullah on our website`);
//     break;
//   case "hassan":
//     console.log(`welcome Hassan on our website`)
//     break;
//   default:
//     console.log(`Invalid user`)

// }



// switch (dice) {
// case 1:
//   console.log (`you got one`);
//   break;
// case 2:
//   console.log (`you got two`);
//   break;
// case 3:
//   console.log (`you got three`);
//   break;
// default:
//   console.log(`you did not roll the dice`);
// }



// while loop:


// var salary = 50000;
// while (salary == true) {
 
//   console.log(`I will go to shopping and will spend money`);
//   salary -= 5000
//   console.log(`after shopping, i am left with ${salary}`)
//   if (salary <= 0) {
//   salary = false;
// }
// }


// do while loop:

// let money = 0;

// do {
//  console.log(`you have` + money + `dollars`);
//  money++;
// } while (money < 10);


// var name = "huxaif"
// console.log( name.length )


// var name = "MuhammadHuzaifKhan"
// console.log(name.slice(0, 8));










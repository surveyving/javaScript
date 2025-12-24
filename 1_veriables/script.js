// let x = 10;

// x = 20;
// console.log(x);

// if (true) {
//   let x = 20;
//   console.log(x);
// }
// console.log(x);

// // Object

// const obj = { name: "Tologon" };

// console.log(obj.name);

// obj.name = "Abai";

// console.log(obj.name);

// // Array

// const arr = [1, 2, 3];

// console.log(arr);

// arr.push(4);

// console.log(arr);

// //

// if (true) {
//   let blockVar = 10;
//   console.log(blockVar);
// }

// let globalVar = "Я глобальная переменная!";

// function foo() {
//   console.log(globalVar);
// }

// foo();

// // useSctrict(строгий режим) - помогает писать более безопасный код, предотврощает использование не явно создаваемых глобальных переменых и других потенциональных ошибок

// function myFunction() {
//   a = 20;
// }

// let f = 100;

// if (true) {
//   let f = 200;
//   console.log(f);
// }

// console.log(f);

// // Диструктуризация - помогает извлекать значение из обьектов или массивов в отдельной переменной

// const person = { userName: "Tologon", userAge: 23 };

// console.log(person.userName);

// const { userName, userAge } = person;
// console.log(userName);
// console.log(userAge);

// const numbers = [1, 2, 3];

// const [first, second] = numbers;

// console.log(first, second);

// let personName = "Tologon";
// let personAge = 23;
// let isStudent = true;
// let personData = { name: "Alice", personAge: 25 };

// console.log(
//   "Тип personName: " + typeof personName,
//   "\nТип personAge: " + typeof personAge,
//   "\nТип isStudent: " + typeof isStudent,
//   "\nТип personData " + typeof personData
// );

// console.log(`
//   Тип personName: ${typeof personName}
//   Тип personAge: ${typeof personAge}
//   Тип isStudent: ${typeof isStudent}
//   Тип personData ${typeof personData}
// `);

// const PI = 3.14;
// let radius = 5;
// let area = PI * radius * radius;
// console.log(area);

//

// const user = {
//   name: "Tologon",
//   age: 23,
//   prefession: "Электрик",
// };

// const { name: peopleName, age: peopleAge, prefession: peopleProfession } = user;

// console.log(`Имя: ${peopleName}`);
// console.log(`Имя: ${peopleAge}`);
// console.log(`Имя: ${peopleProfession}`);

// document.getElementById("p1").textContent = `Имя: ${peopleName}`;
// document.getElementById("p2").textContent = `Возраст: ${peopleAge}`;
// document.getElementById("p3").textContent = `Профессия: ${peopleProfession}`;

// document.getElementById("all").innerHTML += `
//   <p>Имя ${peopleName}</p>
//   <p>Возраст: ${peopleAge}</p>
//   <p>Профессия: ${peopleAge}</p>
// `;

// var ourFirstFunction = function () {
//   console.log("Привет, мир!");
// };

// ourFirstFunction();

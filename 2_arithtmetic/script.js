// let a = 5;
// let b = 3;
// let result = a + b;

// let x = 10;
// console.log(x);
// x = 20;
// console.log(x);

// let f = 10;

// f = f + 10;
// console.log(f);

// document.querySelector(".text-block").innerHTML += `
//   <p>Третий блок текста</p>
//   <small>Заключение</small>
// `;

// let y = 10;

// y -= 4;
// console.log(y);

// console.log(5 !== 6);

// let age = 18;

// let peopleStatus = age >= 18 ? "Взрослый" : "Ребенок";

// console.log(peopleStatus);

// let value = null;
// let finalResult = (value ??= 10);
// console.log(finalResult);

// class User {}

// let people = new User();
// console.log(people instanceof User);
// console.log(void 42);

// let j = (1, 2, 3);
// console.log(j);

// let labor = { name: "Александр" };
// console.log("age" in labor);

// let worker = { name: "Stepan" };
// delete worker.name;
// console.log(worker);

// class Workman {}

// let workman = new Workman();
// console.log(workman);

// let numbers = [1, 2, 3];
// let newNumbers = [...numbers, 4, 5, 6];

// console.log(newNumbers);

// function sumFunction(...theArgs) {
//   let total = 0;
//   for (const arg of theArgs) {
//     total += arg;
//   }
//   return total;
// }

// console.log(sumFunction(1, 2, 3, 4));

async function fetchData() {
  let response = await fetch("data.json");
  let data = await response.json();
  console.log(data.employees[1].lastName);
  console.log(data.employees[0].firstName, data.employees[0].lastName);
}

fetchData();

async function fetchDataHTML() {
  try {
    let response = await fetch("data.json");

    if (!response.ok) {
      throw new Error(`Ошибка загрузки данных: ${response.statusText}`);
    }
    let data = await response.json();
    let outputElement = document.getElementById("root");
    data.employees.forEach((employee) => {
      let employeeElement = document.createElement("p");
      employeeElement.textContent = `Сотрудник: ${employee.firstName} ${employee.lastName}`;
      outputElement.appendChild(employeeElement);
    });
  } catch (error) {
    console.error("Ошибка при загрузке данных", error);
  }
}

fetchDataHTML();

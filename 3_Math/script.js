console.log(Math.round(2.3));
console.log(Math.floor(2.9));
console.log(Math.ceil(2.4));
console.log(Math.trunc(2.4));

console.log(Math.pow(2, 3)); //Возведение в степень
console.log(Math.sqrt(16));

console.log(Math.random() * 10);

function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1));
}

console.log(getRandom(1, 50));

console.log(Math.floor(Math.random() * 10));

let min = 30,
  max = 70;

const randomNumber = Math.floor(Math.random() * (max - min + 1));
console.log(randomNumber);

let form = document.querySelector(".generator-form"),
  minInput = form.querySelector(".generator-min"),
  maxInput = form.querySelector(".generator-max"),
  display = form.querySelector(".display-value");

form.addEventListener("click", (event) => {
  event.preventDefault();
  const actions = {
    submit() {
      let min = +minInput.value,
        max = +maxInput.value;

      if (min >= max)
        return alert("Минимальное число не должно быть больше максимального");
      display.textContent = Math.floor(Math.random() * (max - min + 1) + min);
    },
    reset() {
      minInput.value = minInput.defaultValue;
      maxInput.value = maxInput.defaultValue;
      display.textContent = "0";
    },
  };
  actions[event.target.type]?.();
});

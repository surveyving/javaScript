const root = document.getElementById("root");
const createPrompt = (rootElement) => {
  let userName = window.prompt("Ваше имя:", "Tologon");
  const resultMessage = document.createElement("p");
  if (userName !== null) {
    resultMessage.textContent = `Ваше имя: ${userName}`;
  } else {
    resultMessage.textContent = `Вы отменили ввод`;
  }
  rootElement.appendChild(resultMessage);
};

// createPrompt(root);

const form = document.querySelector("#userForm");
const reset = document.querySelector("#reset");
const formResult = document.getElementById("result");
const headingName = document.querySelector("h2 span");

const formSubmit = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const name = formData.get("name");
  if (!name) {
    alert("Введите имя!");
    return;
  }
  const newParagraph = document.createElement("p");
  newParagraph.textContent = `Имя добавлено: ${name}`;
  formResult.appendChild(newParagraph);

  e.target.reset();
  console.log("Имя добавлено: " + name);
};

const appReset = () => {
  formResult.textContent = "";
  console.clear();
  console.log("Форма очищена");
};

form.addEventListener("submit", formSubmit);
reset.addEventListener("click", appReset);

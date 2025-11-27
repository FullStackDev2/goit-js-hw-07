function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, 0)}`;
}
  
const controls = document.querySelector("#controls");
  const input = controls.querySelector("input");
  const btnCreate = controls.querySelector("[data-create]");
  const btnDestroy = controls.querySelector("[data-destroy]");
  const boxes = document.querySelector("#boxes");

  btnCreate.addEventListener("click", () => {
    const amount = Number(input.value.trim());

    if (amount < 1 || amount > 100) {
      alert("Please enter a number between 1 and 100");
      return;
    }

    destroyBoxes();     
    createBoxes(amount); 
    input.value = "";    
  });

  btnDestroy.addEventListener("click", destroyBoxes);

  function createBoxes(amount) {
    const elements = [];
    let size = 30;

    for (let i = 0; i < amount; i++) {
      const box = document.createElement("div");
      box.style.width = `${size}px`;
      box.style.height = `${size}px`;
      box.style.backgroundColor = getRandomHexColor();
      box.style.margin = "5px";
      elements.push(box);
      size += 10;
    }

    boxes.append(...elements);
  }

function destroyBoxes() {
    boxes.innerHTML = "";
}
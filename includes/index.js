const emojis = ["🐥", "🐯", "🐼"];

// console.log(emojis.includes("rithish"));
// let name = "arun";
// if (emojis.includes(name)) {
//   console.log("yes available");
// }

const addItemBtn = document.getElementById("add-item-btn");
const itemInput = document.getElementById("item-input");
const list = document.getElementById("list");

const shoppingList = [];

addItemBtn.addEventListener("click", function () {
  if (!shoppingList.includes(itemInput.value)) {
    shoppingList.push(itemInput.value);
    render();
  } else {
    list.innerHTML += `<li class="list-item">cant add this, it already exist</li>`;
    console.log(list.innerHTML);
  }

  itemInput.value = "";
});

function render() {
  let html = "";
  for (let item of shoppingList) {
    html += `<li class="list-item">${item}</li>`;
    console.log("hi");
  }
  list.innerHTML = html;
}



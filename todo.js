let todoItems = [];  
let itemIdCounter = 1;  
let isAscending = true;  

const inputField = document.querySelector(".inp-field");  
const addButton = document.querySelector(".btn-add");  
const sortButton = document.querySelector(".btn-sort");  
const listContainer = document.querySelector(".list-container");  
const clearBtnA = document.querySelector(".clr-a");  
const clearBtnB = document.querySelector(".clr-b");  
const sortIconWhite = document.querySelector(".sort-white");  
const sortIconBlack = document.querySelector(".sort-black");  

addButton.addEventListener("click", () => {  
  if (inputField.value.trim() !== "") {  
    todoItems.push({  
      id: itemIdCounter,  
      text: inputField.value,  
    });  
    itemIdCounter++;  
    inputField.value = "";  
    renderList();  
  }  
});  

sortButton.addEventListener("click", () => {  
  if (todoItems.length === 0) return;  

  if (isAscending) {  
    todoItems.sort((a, b) => a.text.localeCompare(b.text));  
  } else {  
    todoItems.sort((a, b) => b.text.localeCompare(a.text));  
  }  

  isAscending = !isAscending;  

  if (isAscending) {  
    sortIconWhite.src = "./images/Group 74.png";  
    sortIconBlack.src = "./images/Group 34.png";  
  } else {  
    sortIconWhite.src = "./images/Group 90.png";  
    sortIconBlack.src = "./images/Group 91.png";  
  }  

  renderList();  
});  

clearBtnA.addEventListener("click", () => inputField.value = "");  
clearBtnB.addEventListener("click", () => inputField.value = "");  

function renderList() {  
  listContainer.innerHTML = "";  

  if (todoItems.length === 0) {  
    listContainer.classList.remove("visible");  
    return;  
  }  

  listContainer.classList.add("visible");  

  todoItems.forEach((task, index) => {  
    const li = document.createElement("li");  
    li.textContent = task.text;  
    li.value = task.id;  

    const delIconA = document.createElement("img");  
    delIconA.src = "./images/Group 77.png";  
    delIconA.className = "del-a";  

    const delIconB = document.createElement("img");  
    delIconB.src = "./images/Group 70.png";  
    delIconB.className = "del-b";  

    delIconA.addEventListener("click", () => {  
      todoItems.splice(index, 1);  
      renderList();  
    });  

    delIconB.addEventListener("click", () => {  
      todoItems.splice(index, 1);  
      renderList();  
    });  

    li.appendChild(delIconA);  
    li.appendChild(delIconB);  
    listContainer.appendChild(li);  
  });  
}
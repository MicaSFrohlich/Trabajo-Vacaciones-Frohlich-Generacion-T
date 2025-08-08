let numberOfSquares=6;
let colors=[];
let pickedColor;

const boxes = document.querySelectorAll('.square');
const colorDisplay=document.getElementById('colorDisplay')
const message = document.getElementById("message");
const h1 = document.querySelector("h1");
const resetButton=document.querySelector("#reset")
const buttons=document.querySelectorAll(".mode")
//const easy = document.getElementById("easy");
//const hard = document.getElementById("hard");

function reset() {
    colors = generateRandomColors(numberOfSquares);
    pickedColor = pickColor(colors);
    colorDisplay.textContent = pickedColor;
    resetButton.textContent = "Nuevos Colores";
    message.textContent = "...";
    h1.style.backgroundColor = "#f396cf";

    for (let i = 0; i < boxes.length; i++) {
        if (i < numberOfSquares) {
            boxes[i].style.backgroundColor = colors[i];
            boxes[i].classList.remove("square-hidden");
            boxes[i].style.display = "block";
        } else {
            boxes[i].style.display = "none";
        }
    }
}

//paso 4
function squares(){
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = colors[i];

    boxes[i].addEventListener("click", function () {
    const clickedColor = this.style.backgroundColor;

      if (clickedColor === pickedColor) {
        message.textContent = "El color es correcto !!";
        h1.style.backgroundColor = pickedColor;
        changeColors(pickedColor);
        resetButton.textContent = "Play Again?"

      } else {
        this.classList.add("square-hidden");
        message.textContent = "Intentalo nuevamente :(";
      }
    });
  }
}

//inicia la pagina y llama a la funcion para iniciar los botones y a la funcion para resetear el juego
function init(){
  initButtons();
  reset();
  squares();
}

init(); // inicio el juego
colorDisplay.textContent = pickedColor;

//funciones para los colores

//le doy un color a cada caja
function changeColors(color){
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].style.backgroundColor = color;
    }
}

//elijo el color ganador
function pickColor(colorArray){
    const random = Math.floor(Math.random() * colorArray.length);
    return colors[random];
}

//genero un rgb random
function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function generateRandomColors(num) {
  const arrayColors = [];
  for (let i = 0; i < num; i++) {
    arrayColors.push(randomColor());
  }
  return arrayColors;
}

//botones

resetButton.addEventListener("click", reset);

// funcion para los botones hard y easy combinados
function initButtons(){
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
           
      buttons[0].classList.remove("selected");
      buttons[1].classList.remove("selected");

      this.classList.add("selected");
        if (this.textContent === "Easy") {
          numberOfSquares = 3;
        } else {
          numberOfSquares = 6;
        }

      reset();
    });
  }
}

//funciones de hard y easy anteriores

// easy.addEventListener("click", function() {
//     hard.classList.remove("selected");
//     easy.classList.add("selected");
//     numberOfSquares = 3;
//     reset();
// });

// hard.addEventListener("click", function() {
//     easy.classList.remove("selected");
//     hard.classList.add("selected");
//     numberOfSquares = 6;
//     reset();
// });
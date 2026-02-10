
let scoreA = 0;
let scoreB = 0;


const scoreAText = document.getElementById("scoreA");
const scoreBText = document.getElementById("scoreB");
const btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const btnReset = document.getElementById("btnReset");
const message = document.getElementById("message");

function updateScore() {
  scoreAText.textContent = scoreA;
  scoreBText.textContent = scoreB;

  if (scoreA === scoreB) {
    message.textContent = "Empate";
  } else if (scoreA > scoreB) {
    message.textContent = "Va ganando FCB";
  } else {
    message.textContent = "Va ganando RMD";
  }
}


btnA.addEventListener("click", () => {
  scoreA++;
  updateScore();
});


btnB.addEventListener("click", () => {
  scoreB++;
  updateScore();
});


btnReset.addEventListener("click", () => {
  scoreA = 0;
  scoreB = 0;
  updateScore();
  message.textContent = "Marcador reiniciado";
});

let players = [];

const form = document.getElementById("playerForm");
const input = document.getElementById("playerName");
const playerList = document.getElementById("playerList");
const playerMessage = document.getElementById("playerMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = input.value.trim();


  if (name === "") {
    playerMessage.textContent = "El nombre no puede estar vacío";
    return;
  }


  if (players.includes(name)) {
    playerMessage.textContent = "El jugador ya existe";
    return;
  }


  players.push(name);

  input.value = "";
  playerMessage.textContent = "Jugador añadido";

  mostrarJugadores();
});

function mostrarJugadores() {
  playerList.innerHTML = "";

  players.forEach(function (player, index) {
    const li = document.createElement("li");
    li.textContent = player;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", function () {
      players.splice(index, 1);
      mostrarJugadores();
    });

    li.appendChild(btnEliminar);
    playerList.appendChild(li);
  });
}

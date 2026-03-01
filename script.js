let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const bodyWeb = document.querySelector("body");
const checkBtn = document.querySelector(".check");
const againBtn = document.querySelector(".again");
const answerNum = document.querySelector(".number");
const input = document.querySelector(".guess");
const message = document.querySelector(".message");
const scoreText = document.querySelector(".score");
const highscoreText = document.querySelector(".highscore");

input.addEventListener("keydown", (e)=> {
  if(e.key === "Enter"){
    checkBtn.click();
  }
})

checkBtn.addEventListener("click", function () {
  const guess = Number(input.value);

  if (!guess) {
    message.textContent = "⛔ Enter a Number!";
  }

  else if (guess === secretNumber) {
    message.textContent = "🎉 True!";
    answerNum.textContent = secretNumber;

    bodyWeb.style.backgroundColor = "green";

    if (score > highscore) {
      highscore = score;
      highscoreText.textContent = highscore;
    }
  }

  else if (guess !== secretNumber) {
    if (score > 1) {
      message.textContent =
        guess > secretNumber ? "📈 high Score!" : "📉 low score!";
      score--;
      scoreText.textContent = score;
    } else {
      message.textContent = "💥 Baakhti!";
      scoreText.textContent = 0;
      bodyWeb.style.backgroundColor = "red";
    }
  }
});

againBtn.addEventListener("click", function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  message.textContent = "Start guessing...";
  scoreText.textContent = score;
  answerNum.textContent = "?";
  input.value = "";
  bodyWeb.style.backgroundColor = "#222";
});

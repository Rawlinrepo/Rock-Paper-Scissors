let choice = parseInt(prompt("Choose option:\n1. Rock\n2. Paper\n3. Scissors"));

function getHumanChoice(choice) {
  if (choice === 1) return "Rock";
  if (choice === 2) return "Paper";
  if (choice === 3) return "Scissors";
}

let human = getHumanChoice(choice);
console.log("You Choose: " + human);

function getComputerChoice() {
  let num = Math.floor(Math.random() * 3);
  if (num === 0) return "Rock";
  if (num === 1) return "Paper";
  if (num === 2) return "Scissors";
}

let pc = getComputerChoice();
console.log("PC Choose: " + pc);

if (human === pc) {
  console.log("Tie!");
} else if (
  (human === "Rock" && pc === "Scissors") ||
  (human === "Paper" && pc === "Rock") ||
  (human === "Scissors" && pc === "Paper")
) {
  console.log("You win!");
} else {
  console.log("Computer wins!");
}

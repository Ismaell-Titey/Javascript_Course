// script.js — rock paper scissors with localStorage and reset
// (using only DOM basics, no arrays/loops for core logic — just if/else)

// ---------- DOM elements ----------
const playerScoreDisplay = document.getElementById('playerScoreDisplay');
const computerScoreDisplay = document.getElementById('computerScoreDisplay');
const playerChoiceIcon = document.getElementById('playerChoiceIcon');
const computerChoiceIcon = document.getElementById('computerChoiceIcon');
const resultMessage = document.getElementById('resultMessage');

const rockBtn = document.getElementById('rockBtn');
const paperBtn = document.getElementById('paperBtn');
const scissorsBtn = document.getElementById('scissorsBtn');
const resetBtn = document.getElementById('resetBtn');

// ---------- game state (persisted) ----------
let playerScore = 0;
let computerScore = 0;

// ---------- load scores from localStorage ----------
function loadScores() {
  const savedPlayer = localStorage.getItem('rps_player_score');
  const savedComputer = localStorage.getItem('rps_computer_score');

  if (savedPlayer !== null) {
    playerScore = Number(savedPlayer);
  } else {
    playerScore = 0;
  }

  if (savedComputer !== null) {
    computerScore = Number(savedComputer);
  } else {
    computerScore = 0;
  }

  // update the display after loading
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

// ---------- save scores to localStorage ----------
function saveScores() {
  localStorage.setItem('rps_player_score', playerScore);
  localStorage.setItem('rps_computer_score', computerScore);
}

// ---------- update score UI (just displays) ----------
function updateScoreDisplay() {
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

// ---------- helper: get computer move (random) ----------
function getComputerMove() {
  const randomNumber = Math.floor(Math.random() * 3); // 0,1,2

  if (randomNumber === 0) {
    return 'rock';
  } else if (randomNumber === 1) {
    return 'paper';
  } else {
    return 'scissors';
  }
}

// ---------- helper: convert move to emoji/icon ----------
function getMoveIcon(move) {
  if (move === 'rock') {
    return '✊';
  } else if (move === 'paper') {
    return '✋';
  } else {
    return '✌️';
  }
}

// ---------- determine winner and update game state ----------
function playRound(playerMove) {
  const computerMove = getComputerMove();

  // show the chosen icons
  playerChoiceIcon.textContent = getMoveIcon(playerMove);
  computerChoiceIcon.textContent = getMoveIcon(computerMove);

  // ----- decide winner (using if/else, no loops/arrays) -----
  let resultText = '';

  // tie
  if (playerMove === computerMove) {
    resultText = 'tie!';
  }
  // player wins cases
  else if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    resultText = 'you win! 🎉';
    playerScore = playerScore + 1;
  }
  // otherwise computer wins
  else {
    resultText = 'computer wins 😵';
    computerScore = computerScore + 1;
  }

  // update score display
  updateScoreDisplay();

  // save to localStorage
  saveScores();

  // show result message (more descriptive)
  // We'll make it more friendly with the moves
  if (resultText === 'tie!') {
    resultMessage.textContent = `tie — both chose ${playerMove}`;
  } else if (resultText === 'you win! 🎉') {
    resultMessage.textContent = `you win! ${playerMove} beats ${computerMove}`;
  } else {
    resultMessage.textContent = `computer wins — ${computerMove} beats ${playerMove}`;
  }
}

// ---------- event listeners for move buttons ----------
rockBtn.addEventListener('click', function() {
  playRound('rock');
});

paperBtn.addEventListener('click', function() {
  playRound('paper');
});

scissorsBtn.addEventListener('click', function() {
  playRound('scissors');
});

// ---------- reset function ----------
function resetGame() {
  // reset scores to zero
  playerScore = 0;
  computerScore = 0;

  // update UI
  updateScoreDisplay();

  // clear icons and message
  playerChoiceIcon.textContent = '❔';
  computerChoiceIcon.textContent = '❔';
  resultMessage.textContent = 'scores reset — make your move';

  // update localStorage to reflect reset
  saveScores();
}

resetBtn.addEventListener('click', resetGame);

// ---------- on page load: restore scores from localStorage ----------
loadScores();

// also set a friendly initial message (without overriding if something already there)
if (resultMessage.textContent.trim() === 'make your move') {
  // it's already fine
} else {
  // if loaded from cache with something else, keep it, but initial will be 'make your move'
}

// make sure icons show question mark on load
playerChoiceIcon.textContent = '❔';
computerChoiceIcon.textContent = '❔';
// (but if localStorage had score, it stays – we just reset the icons)
// we don't store moves, so this is fine.

// small extra: reset result message only if needed? keep it as 'make your move'
// but we want it to stay as initial. if localStorage doesn't affect it, fine.
// to be safe, set result message to 'make your move' only on first load.
// but if we refresh, we want it to still say that.
// we can just set it on load if it's empty? no, it will be overwritten by html.
// Better: if nothing chosen, show 'make your move' after load.
// Since we don't store moves, we want the message to reflect "no game yet"
// But it's fine: localStorage only stores scores, not moves.
// So on load, resultMessage will still be the default from HTML.
// But if we want to be extra consistent, set it here:
// (only if it's not set — but HTML sets it, so it's fine)
// however, if we reset and then reload, it will show 'scores reset' – but that's fine.
// on a fresh reload, it shows 'make your move'. good.

// Final safety: if the icons are still weird, set them.
// already set above.
console.log('✨ rock paper scissors ready — scores loaded from localStorage');
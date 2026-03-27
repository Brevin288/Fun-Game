const choices = ['rock', 'paper', 'scissors'];
const icons = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

let round = 1;
let playerPoints = 0;
let computerPoints = 0;
const MAX_ROUNDS = 5;

document.getElementById('rock').addEventListener('click', () => playGame('rock'));
document.getElementById('paper').addEventListener('click', () => playGame('paper'));
document.getElementById('scissors').addEventListener('click', () => playGame('scissors'));
document.getElementById('restart-btn').addEventListener('click', restartGame);

function playGame(playerChoice) {
    if (round > MAX_ROUNDS) return;
    
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    
    document.getElementById('player-icon').textContent = icons[playerChoice];
    document.getElementById('computer-icon').textContent = icons[computerChoice];
    
    const result = determineWinner(playerChoice, computerChoice);
    document.getElementById('result-message').textContent = result.message;
    
    updateScore(result.outcome);
    addToTable(round, playerChoice, computerChoice, result.outcome);
    
    document.getElementById('round').textContent = round;
    document.getElementById('playerPoints').textContent = playerPoints;
    document.getElementById('computerPoints').textContent = computerPoints;
    
    round++;
    
    // Check if game is over
    if (round > MAX_ROUNDS) {
        endGame();
    }
}

function determineWinner(player, computer) {
    if (player === computer) {
        return { outcome: 'Draw', message: "It's a draw!" };
    } else if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return { outcome: 'Win', message: 'You win!' };
    } else {
        return { outcome: 'Loss', message: 'You lose!' };
    }
}

function updateScore(outcome) {
    if (outcome === 'Win') {
        playerPoints += 3;
    } else if (outcome === 'Loss') {
        computerPoints += 3;
    } else {
        playerPoints += 1;
        computerPoints += 1;
    }
}

function addToTable(round, player, computer, result) {
    const tableBody = document.getElementById('score-body');
    const row = tableBody.insertRow();
    row.insertCell(0).textContent = round;
    row.insertCell(1).textContent = player.charAt(0).toUpperCase() + player.slice(1);
    row.insertCell(2).textContent = computer.charAt(0).toUpperCase() + computer.slice(1);
    row.insertCell(3).textContent = result;
}

function endGame() {
    // Hide buttons and show trophy
    document.querySelectorAll('.choice').forEach(btn => btn.disabled = true);
    
    const trophySection = document.getElementById('trophy-section');
    const winnerMessage = document.getElementById('winner-message');
    
    if (playerPoints > computerPoints) {
        winnerMessage.textContent = `🎉 You Win! 🎉\nYour Points: ${playerPoints} vs Computer: ${computerPoints}`;
    } else if (computerPoints > playerPoints) {
        winnerMessage.textContent = `💻 Computer Wins! 💻\nComputer Points: ${computerPoints} vs Your Points: ${playerPoints}`;
    } else {
        winnerMessage.textContent = `It's a Perfect Tie!\nBoth have ${playerPoints} points!`;
    }
    
    trophySection.style.display = 'block';
}

function restartGame() {
    // Reset variables
    round = 1;
    playerPoints = 0;
    computerPoints = 0;
    
    // Clear table
    document.getElementById('score-body').innerHTML = '';
    
    // Reset display
    document.getElementById('round').textContent = '1';
    document.getElementById('playerPoints').textContent = '0';
    document.getElementById('computerPoints').textContent = '0';
    document.getElementById('result-message').textContent = '';
    document.getElementById('player-icon').textContent = '';
    document.getElementById('computer-icon').textContent = '';
    
    // Hide trophy section
    document.getElementById('trophy-section').style.display = 'none';
    
    // Re-enable buttons
    document.querySelectorAll('.choice').forEach(btn => btn.disabled = false);
}
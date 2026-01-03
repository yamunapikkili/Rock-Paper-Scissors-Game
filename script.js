let userScore = 0;
let computerScore = 0;
let ties = 0;

// Map choices to emojis
const emojiMap = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

function play(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    const userEmoji = document.querySelector('#user-choice .choice-emoji');
    const computerEmoji = document.querySelector('#computer-choice .choice-emoji');
    const winnerText = document.getElementById('winner');

    // Reset
    userEmoji.classList.remove('animate');
    computerEmoji.classList.remove('animate');
    winnerText.classList.remove('win', 'lose', 'tie');

    // Start animation (random emojis bouncing)
    let animationCount = 0;
    const animInterval = setInterval(() => {
        userEmoji.textContent = emojiMap[choices[Math.floor(Math.random() * 3)]];
        computerEmoji.textContent = emojiMap[choices[Math.floor(Math.random() * 3)]];
        userEmoji.classList.add('animate');
        computerEmoji.classList.add('animate');
        animationCount++;
        if (animationCount > 5) clearInterval(animInterval);
    }, 100);

    // Show final choice after animation
    setTimeout(() => {
        userEmoji.textContent = emojiMap[userChoice];
        computerEmoji.textContent = emojiMap[computerChoice];
        userEmoji.classList.add('animate');
        computerEmoji.classList.add('animate');

        let winner = '';
        if (userChoice === computerChoice) {
            winner = "It's a tie!";
            ties++;
            winnerText.classList.add('tie');
        } else if (
            (userChoice === 'rock' && computerChoice === 'scissors') ||
            (userChoice === 'paper' && computerChoice === 'rock') ||
            (userChoice === 'scissors' && computerChoice === 'paper')
        ) {
            winner = "You win! 🎉";
            userScore++;
            winnerText.classList.add('win');
        } else {
            winner = "Computer wins! 💻";
            computerScore++;
            winnerText.classList.add('lose');
        }

        winnerText.textContent = winner;
        document.getElementById('user-score').textContent = userScore;
        document.getElementById('computer-score').textContent = computerScore;
        document.getElementById('ties').textContent = ties;

    }, 700); // delay for animation
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    ties = 0;
    document.getElementById('user-score').textContent = userScore;
    document.getElementById('computer-score').textContent = computerScore;
    document.getElementById('ties').textContent = ties;
    document.querySelector('#user-choice .choice-emoji').textContent = '❔';
    document.querySelector('#computer-choice .choice-emoji').textContent = '❔';
    const winnerText = document.getElementById('winner');
    winnerText.textContent = 'Make your move!';
    winnerText.classList.remove('win', 'lose', 'tie');
}

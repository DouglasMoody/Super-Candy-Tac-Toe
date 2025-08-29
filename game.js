class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'x';
        this.gameActive = true;
        this.winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.cells = document.querySelectorAll('.cell');
        this.message = document.getElementById('message');
        this.resetBtn = document.getElementById('resetBtn');
        this.bgMusic = document.getElementById('bgMusic');
        this.moveSound = document.getElementById('moveSound');
        this.winSound = document.getElementById('winSound');
        this.loseSound = document.getElementById('loseSound');
        
        this.initGame();
    }

    initGame() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', () => this.handleClick(cell));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        
        // Start background music
        document.addEventListener('click', () => {
            this.bgMusic.play();
            this.bgMusic.volume = 0.3;
        }, { once: true });
    }

    handleClick(cell) {
        const index = cell.dataset.index;
        
        if (this.board[index] === '' && this.gameActive) {
            // Player move
            this.makeMove(index, 'x');
            
            // Check if game is over after player's move
            if (this.gameActive) {
                // Computer move
                setTimeout(() => this.computerMove(), 500);
            }
        }
    }

    makeMove(index, player) {
        this.board[index] = player;
        const cell = this.cells[index];
        cell.classList.add(player);
        cell.classList.add('pop');
        this.moveSound.currentTime = 0;
        this.moveSound.play();
        
        setTimeout(() => cell.classList.remove('pop'), 300);
        
        if (this.checkWin(player)) {
            this.endGame(player === 'x' ? 'You won!' : 'Computer wins!');
            player === 'x' ? this.winSound.play() : this.loseSound.play();
        } else if (!this.board.includes('')) {
            this.endGame('Draw!');
            this.loseSound.play();
        }
    }

    computerMove() {
        const bestMove = this.findBestMove();
        if (bestMove !== -1) {
            this.makeMove(bestMove, 'o');
        }
    }

    findBestMove() {
        // Try to win
        const winMove = this.findWinningMove('o');
        if (winMove !== -1) return winMove;

        // Block player's winning move
        const blockMove = this.findWinningMove('x');
        if (blockMove !== -1) return blockMove;

        // Take center if available
        if (this.board[4] === '') return 4;

        // Take corners
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(i => this.board[i] === '');
        if (availableCorners.length > 0) {
            return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        }

        // Take any available space
        const availableMoves = this.board.map((cell, index) => cell === '' ? index : null).filter(cell => cell !== null);
        if (availableMoves.length > 0) {
            return availableMoves[Math.floor(Math.random() * availableMoves.length)];
        }

        return -1;
    }

    findWinningMove(player) {
        for (let i = 0; i < this.board.length; i++) {
            if (this.board[i] === '') {
                this.board[i] = player;
                if (this.checkWin(player)) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }
        return -1;
    }

    checkWin(player) {
        return this.winPatterns.some(pattern => {
            const win = pattern.every(index => this.board[index] === player);
            if (win) {
                pattern.forEach(index => this.cells[index].classList.add('win'));
            }
            return win;
        });
    }

    endGame(message) {
        this.gameActive = false;
        this.message.textContent = message;
    }

    resetGame() {
        this.board = Array(9).fill('');
        this.gameActive = true;
        this.currentPlayer = 'x';
        this.message.textContent = '';
        
        this.cells.forEach(cell => {
            cell.classList.remove('x', 'o', 'win');
        });
    }
}

// Initialize the game
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
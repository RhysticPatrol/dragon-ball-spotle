document.addEventListener('DOMContentLoaded', () => {
    const MAX_GUESSES = 6;
    let guesses = [];
    let gameOver = false;
    let targetCharacter = null;

    // DOM Elements
    const input = document.getElementById('guess-input');
    const autocompleteList = document.getElementById('autocomplete-list');
    const guessBtn = document.getElementById('guess-btn');
    const guessesContainer = document.getElementById('guesses-container');
    const attemptsCount = document.getElementById('attempts-count');
    const modal = document.getElementById('game-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const shareBtn = document.getElementById('share-btn');
    const shareToast = document.getElementById('share-toast');

    // Initialize Game
    function initApp() {
        const index = window.getDailyCharacterIndex();
        targetCharacter = window.characters[index];

        loadState();
        updateUI();

        // Event Listeners
        input.addEventListener('input', handleAutocomplete);
        guessBtn.addEventListener('click', () => submitGuess(input.value));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') submitGuess(input.value);
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target !== input) autocompleteList.innerHTML = '';
        });

        shareBtn.addEventListener('click', shareResult);
    }

    function loadState() {
        const todayStr = new Date().toDateString();
        const savedState = localStorage.getItem('dbzSpotleState_reroll1');

        if (savedState) {
            const state = JSON.parse(savedState);
            if (state.date === todayStr) {
                guesses = state.guesses;
                gameOver = state.gameOver;
            } else {
                localStorage.removeItem('dbzSpotleState_reroll1');
                guesses = [];
                gameOver = false;
            }
        }
    }

    function saveState() {
        const state = {
            date: new Date().toDateString(),
            guesses,
            gameOver
        };
        localStorage.setItem('dbzSpotleState_reroll1', JSON.stringify(state));
    }

    function handleAutocomplete(e) {
        const val = e.target.value.toLowerCase();
        autocompleteList.innerHTML = '';
        if (!val) return;

        const filtered = window.characters.filter(char => 
            char.name.toLowerCase().includes(val) && 
            !guesses.some(g => g.name === char.name)
        );

        filtered.forEach(char => {
            const li = document.createElement('li');
            li.textContent = char.name;
            li.addEventListener('click', () => {
                input.value = char.name;
                autocompleteList.innerHTML = '';
                submitGuess(char.name);
            });
            autocompleteList.appendChild(li);
        });
    }

    function submitGuess(name) {
        if (gameOver || guesses.length >= MAX_GUESSES) return;

        const charName = name.trim();
        const character = window.characters.find(c => c.name.toLowerCase() === charName.toLowerCase());

        if (!character) {
            alert("Character not found. Try selecting from the autocomplete list.");
            return;
        }

        if (guesses.some(g => g.name === character.name)) {
            alert("You already guessed this character!");
            return;
        }

        guesses.push(character);
        input.value = '';
        autocompleteList.innerHTML = '';

        if (character.name === targetCharacter.name) {
            gameOver = true;
        } else if (guesses.length >= MAX_GUESSES) {
            gameOver = true;
        }

        saveState();
        updateUI();

        // Scroll down
        setTimeout(() => {
            window.scrollTo(0, document.body.scrollHeight);
        }, 100);
    }

    function isPartialSaga(saga1, saga2) {
        return saga1 !== saga2 && saga1.startsWith('DBZ') && saga2.startsWith('DBZ');
    }

    function updateUI() {
        guessesContainer.innerHTML = '';
        attemptsCount.textContent = guesses.length;

        guesses.forEach((guess, index) => {
            const row = document.createElement('div');
            row.className = 'guess-row';

            // Name
            const nameCell = document.createElement('div');
            nameCell.className = `guess-cell name-cell match-none`;
            if (guess.name === targetCharacter.name) nameCell.className = `guess-cell name-cell match-exact`;
            nameCell.textContent = guess.name;
            row.appendChild(nameCell);

            // Gender
            const genderCell = document.createElement('div');
            genderCell.className = `guess-cell ${guess.gender === targetCharacter.gender ? 'match-exact' : 'match-none'}`;
            genderCell.textContent = guess.gender;
            row.appendChild(genderCell);

            // Species
            const speciesCell = document.createElement('div');
            speciesCell.className = `guess-cell ${guess.species === targetCharacter.species ? 'match-exact' : 'match-none'}`;
            speciesCell.textContent = guess.species;
            row.appendChild(speciesCell);

            // Affiliation
            const affCell = document.createElement('div');
            affCell.className = `guess-cell ${guess.affiliation === targetCharacter.affiliation ? 'match-exact' : 'match-none'}`;
            affCell.textContent = guess.affiliation;
            row.appendChild(affCell);

            // Debut Saga
            const sagaCell = document.createElement('div');
            let sagaClass = 'match-none';
            if (guess.debutSaga === targetCharacter.debutSaga) sagaClass = 'match-exact';
            else if (isPartialSaga(guess.debutSaga, targetCharacter.debutSaga)) sagaClass = 'match-partial';
            sagaCell.className = `guess-cell ${sagaClass}`;
            sagaCell.textContent = guess.debutSaga;
            row.appendChild(sagaCell);

            // Transform
            const transCell = document.createElement('div');
            transCell.className = `guess-cell ${guess.canTransform === targetCharacter.canTransform ? 'match-exact' : 'match-none'}`;
            transCell.textContent = guess.canTransform;
            row.appendChild(transCell);

            guessesContainer.appendChild(row);
        });

        if (gameOver) {
            input.disabled = true;
            guessBtn.disabled = true;
            if (guesses[guesses.length - 1].name === targetCharacter.name) {
                showEndGameModal(true);
            } else {
                showEndGameModal(false);
            }
        }
    }

    function showEndGameModal(isWin) {
        modal.classList.remove('hidden');
        if (isWin) {
            modalTitle.textContent = "You Win!";
            modalTitle.style.color = 'var(--match-exact)';
            modalMessage.textContent = `Excellent job! You found ${targetCharacter.name} in ${guesses.length} attempts.`;
        } else {
            modalTitle.textContent = "Game Over";
            modalTitle.style.color = 'var(--match-none)';
            modalMessage.textContent = `The character was ${targetCharacter.name}. Better luck next time!`;
        }
    }

    function shareResult() {
        let text = `DBZ Spotle - ${guesses.length}/6\n\n`;
        guesses.forEach(g => {
            text += g.name === targetCharacter.name ? '🟩' : '🟥';
            text += g.gender === targetCharacter.gender ? '🟩' : '🟥';
            text += g.species === targetCharacter.species ? '🟩' : '🟥';
            text += g.affiliation === targetCharacter.affiliation ? '🟩' : '🟥';
            
            if (g.debutSaga === targetCharacter.debutSaga) text += '🟩';
            else if (isPartialSaga(g.debutSaga, targetCharacter.debutSaga)) text += '🟨';
            else text += '🟥';

            text += g.canTransform === targetCharacter.canTransform ? '🟩' : '🟥';
            text += '\n';
        });

        navigator.clipboard.writeText(text).then(() => {
            shareToast.classList.remove('hidden');
            setTimeout(() => { shareToast.classList.add('hidden'); }, 3000);
        });
    }

    initApp();
});

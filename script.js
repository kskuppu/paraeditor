document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const wordCountDisplay = document.getElementById('word-count');
    const analyzeBtn = document.getElementById('analyze-btn');
    const editBtn = document.getElementById('edit-btn');
    const analyzeView = document.getElementById('analyze-view');
    const alertsContainer = document.getElementById('alerts-container');

    let lastWordCount = 0;
    const WORD_LIMIT = 111;

    // Tamil word splitting logic
    // We split by whitespace and filter out empty strings
    function getWords(text) {
        return text.trim().split(/\s+/).filter(word => word.length > 0);
    }

    function showAlert(message, type = 'danger') {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.textContent = message;
        alertsContainer.appendChild(alert);

        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    }

    function updateWordCount() {
        const text = editor.value;
        const words = getWords(text);
        const count = words.length;
        
        wordCountDisplay.textContent = count;

        // Alert if limit reached
        if (count === WORD_LIMIT && lastWordCount < WORD_LIMIT) {
            showAlert('வாழ்த்துக்கள்! 111 சொற்களை எட்டிவிட்டீர்கள்.', 'warning');
        } else if (count > WORD_LIMIT) {
            wordCountDisplay.style.color = 'var(--danger-color)';
        } else {
            wordCountDisplay.style.color = 'var(--accent-color)';
        }

        // Real-time duplicate check
        if (words.length > 0) {
            const lastWord = words[words.length - 1];
            const previousWords = words.slice(0, -1);
            if (previousWords.includes(lastWord)) {
                showAlert(`தவறு! "${lastWord}" என்ற சொல் ஏற்கனவே பயன்படுத்தப்பட்டுள்ளது.`);
            }
        }

        lastWordCount = count;
    }

    function analyzeText() {
        const text = editor.value;
        const words = getWords(text);
        
        analyzeView.innerHTML = '';
        const seenWords = new Set();
        const duplicates = new Set();

        // Find duplicates
        const wordCounts = {};
        words.forEach(word => {
            wordCounts[word] = (wordCounts[word] || 0) + 1;
            if (wordCounts[word] > 1) {
                duplicates.add(word);
            }
        });

        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.className = 'word-wrap';
            
            const wordText = document.createElement('span');
            wordText.textContent = word;
            if (duplicates.has(word)) {
                wordText.className = 'duplicate';
            }
            
            const num = document.createElement('span');
            num.className = 'word-num';
            num.textContent = index + 1;
            
            span.appendChild(wordText);
            span.appendChild(num);
            analyzeView.appendChild(span);
        });

        editor.classList.add('hidden');
        analyzeView.classList.remove('hidden');
        analyzeBtn.classList.add('hidden');
        editBtn.classList.remove('hidden');

        if (words.length !== WORD_LIMIT) {
            showAlert(`எச்சரிக்கை: சொற்களின் எண்ணிக்கை ${words.length}. இது சரியாக 111 ஆக இருக்க வேண்டும்.`, 'warning');
        }
    }

    function backToEdit() {
        editor.classList.remove('hidden');
        analyzeView.classList.add('hidden');
        analyzeBtn.classList.remove('hidden');
        editBtn.classList.add('hidden');
    }

    editor.addEventListener('input', updateWordCount);
    analyzeBtn.addEventListener('click', analyzeText);
    editBtn.addEventListener('click', backToEdit);
});

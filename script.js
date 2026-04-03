class PlagiarismChecker {
    constructor() {
        // Grab the elements from the HTML
        this.textInput = document.getElementById('text-input');
        this.checkBtn = document.getElementById('check-btn');
        this.resultsDiv = document.getElementById('results');
        this.scoreText = document.getElementById('score-text');
        this.statusMessage = document.getElementById('status-message');

        // Add event listener to the button
        this.checkBtn.addEventListener('click', () => this.analyzeText());
    }

    analyzeText() {
        const text = this.textInput.value.trim();

        if (text === "") {
            alert("Please enter some text first!");
            return;
        }

        // Change button text to show it's "loading"
        this.checkBtn.innerText = "Analyzing...";
        this.resultsDiv.classList.add('hidden');

        // Simulate a 1.5-second delay to look like it's processing
        setTimeout(() => {
            this.showResults();
        }, 1500); 
    }

    showResults() {
        // Generate a random score for this simulation
        const randomScore = Math.floor(Math.random() * 100);

        // Update the UI
        this.scoreText.innerText = `${randomScore}%`;
        this.resultsDiv.classList.remove('hidden');
        this.checkBtn.innerText = "Check Text";

        // Give different messages and colors based on the score
        if (randomScore < 20) {
            this.statusMessage.innerText = "Great! This text looks mostly original.";
            this.statusMessage.style.color = "green";
        } else if (randomScore < 50) {
            this.statusMessage.innerText = "Some similarities found. You may want to review it.";
            this.statusMessage.style.color = "orange";
        } else {
            this.statusMessage.innerText = "Warning: High level of plagiarism detected!";
            this.statusMessage.style.color = "red";
        }
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PlagiarismChecker();
});
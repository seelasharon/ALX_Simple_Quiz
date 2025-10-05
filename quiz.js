function checkAnswer() {
    // Identify the correct answer
    var correctAnswer = "4";

    // Retrieve the user's selected radio input
    var selected = document.querySelector('input[name="quiz"]:checked');

    // If nothing selected, treat as incorrect
    if (!selected) {
        var feedbackEl = document.getElementById('feedback');
        if (feedbackEl) feedbackEl.textContent = "That's incorrect. Try again!";
        return;
    }

    var userAnswer = selected.value;

    // Compare and display feedback
    var feedbackEl = document.getElementById('feedback');
    if (!feedbackEl) return;

    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = "Correct! Well done.";
    } else {
        feedbackEl.textContent = "That's incorrect. Try again!";
    }
}

// Add event listener to submit button
var submitButton = document.getElementById('submit-answer');
if (submitButton) {
    submitButton.addEventListener('click', checkAnswer);
}

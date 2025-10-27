document.addEventListener('DOMContentLoaded', () => {
    // Get references to DOM elements
    const ratingState = document.getElementById('rating-state');
    const thankYouState = document.getElementById('thank-you-state');
    const ratingButtons = document.querySelectorAll('.rating-button'); // Select all buttons with this class
    const submitButton = document.getElementById('submit-btn');
    const selectedNumberSpan = document.getElementById('selected-number');

    let selectedRating = null; 

    // Event listener for rating buttons
    ratingButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from any currently active button
            ratingButtons.forEach(btn => btn.classList.remove('active'));

            // Add 'active' class to the clicked button
            button.classList.add('active');

            // Store the data-rating value
            selectedRating = button.dataset.rating;
        });
    });

    // Event listener for the submit button
    submitButton.addEventListener('click', () => {
        if (selectedRating) {
            // Update the span with the selected rating
            selectedNumberSpan.textContent = selectedRating;

            // Hide the rating state and show the thank you state
            ratingState.classList.add('hidden');
            thankYouState.classList.remove('hidden');

        } else {
            // Alert the user if no rating was selected
            alert('Please select a rating before submitting!');
        }
    });
});
// Function to close the Age Gate
function enterSite() {
    const gate = document.getElementById('age-gate');
    gate.style.display = 'none';
}

// Live Member Counter Logic
function startCounter() {
    const countElement = document.getElementById('member-count');
    if (!countElement) return;

    setInterval(() => {
        // Gets the current number
        let currentCount = parseInt(countElement.innerText.replace(',', ''));
        
        // Randomly add or subtract 1-3 members
        let change = Math.floor(Math.random() * 7) - 3; 
        
        let newCount = currentCount + change;
        
        // Update the HTML
        countElement.innerText = newCount.toLocaleString();
    }, 3000); // Updates every 3 seconds
}

// Run counter when page loads
window.onload = startCounter;

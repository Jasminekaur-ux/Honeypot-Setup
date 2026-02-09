// DOM Elements - Getting references to our items in HTML
// We use 'document.getElementById' to find elements by their ID.
const startButton = document.getElementById('start-btn');
const logDiv = document.getElementById('log');
const attackTypeSelect = document.getElementById('attack-type');

// Network diagram boxes to highlight
const internetBox = document.getElementById('internet-box');
const honeypotBox = document.getElementById('honeypot-box');
const realServerBox = document.getElementById('real-server-box');
const arrowHoney = document.getElementById('arrow-honey');

// Initial setup when the page loads
window.onload = function() {
    addLogMessage("System Online: Honeypot is active and listening...");
    addLogMessage("Real Server: Secure and running normally.");
};

// Function to add messages to our fake log
function addLogMessage(message) {
    const p = document.createElement('p'); // Create a new paragraph tag
    
    // Add a simplified timestamp
    const time = new Date().toLocaleTimeString();
    p.innerText = `[${time}] ${message}`;
    
    logDiv.appendChild(p); // Add it to the log area
    logDiv.scrollTop = logDiv.scrollHeight; // Auto-scroll to bottom
}

// Function to start the simulation
function startSimulation() {
    // Disable button so user can't click it twice quickly
    startButton.disabled = true;
    startButton.innerText = "Simulation Running...";
    
    // Get the selected attack type text
    const attackType = attackTypeSelect.options[attackTypeSelect.selectedIndex].text;
    
    // Step 1: Detect initial traffic
    addLogMessage(`Suspicious traffic detected from Internet (${attackType})...`);
    internetBox.classList.add('highlight-attack'); // Highlight Internet box
    arrowHoney.classList.add('arrow-active');      // Animate arrow to honeypot
    
    // Wait 1.5 seconds, then do Step 2
    setTimeout(() => {
        addLogMessage("Traffic diverted to Honeypot Decoy System.");
        honeypotBox.classList.add('highlight-attack'); // Highlight Honeypot
    }, 1500);

    // Wait 3 seconds, then do Step 3
    setTimeout(() => {
        addLogMessage(`Attacker interacting with Honeypot services... logging activity.`);
        // Remove highlight from Internet, keep Honeypot lit
        internetBox.classList.remove('highlight-attack');
        arrowHoney.classList.remove('arrow-active');
    }, 3000);

    // Wait 4.5 seconds, then finish
    setTimeout(() => {
        addLogMessage("ATTACK BLOCKED. Real Server remains untouched.");
        honeypotBox.classList.remove('highlight-attack');
        
        // Highlight the Real Server in green to show it's safe
        realServerBox.classList.add('highlight-safe');
        
        // Cleanup after a moment
        setTimeout(() => {
            realServerBox.classList.remove('highlight-safe');
            startButton.disabled = false;
            startButton.innerText = "Start Attack Simulation";
            addLogMessage("Simulation complete. Resuming monitoring...");
        }, 2000);
        
    }, 4500);
}

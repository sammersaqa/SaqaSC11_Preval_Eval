const initialRoster = [
    "Stone Cold Steve Austin", 
    "The Rock", 
    "Roman Reigns", 
    "Cody Rhodes",
    "Brock Lesnar",
    "Seth Rollins"
];

// 1. Load the roster from local storage.
let storedValues = loadRoster();

// 2. If storage is empty (first-time load), pre-fill the list with the initial roster.
if (storedValues.length === 0) {
    storedValues = [...initialRoster]; // Copy initial roster
    saveRoster(storedValues);         // Save it immediately so it appears in storage
}

// Global Counter Variable
// We use the current number of drawn wrestlers (if any) to set the starting counter.
let entryCounter = initialRoster.length - storedValues.length + 1;


// --- DOM Elements ---
let userInput = document.getElementById('userInput');         
let saveButton = document.getElementById('saveButton');       
let randomButton = document.getElementById('randomButton');   
let displayResult = document.getElementById('displayResult'); 
let valueCount = document.getElementById('valueCount');      
let resetButton = document.getElementById('resetButton'); // Added for completeness


// --- 2. THE COUNTING FUNCTION ---
function updateCountDisplay() {
    valueCount.textContent = `Current Roster Size: ${storedValues.length} Superstars`;
}


// --- 3. THE SAVING FUNCTION ---
function saveInputValue() {
    let inputValue = userInput.value.trim();

    if (inputValue !== '') { 
        storedValues.push(inputValue); 
        
        // *** PERSISTENCE: Save to Local Storage ***
        saveRoster(storedValues);
        
        userInput.value = '';
        updateCountDisplay();
    }
}


// --- 4. STARTING THE ACTION (EVENT LISTENERS) ---
saveButton.addEventListener('click', saveInputValue);

userInput.addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); 
        saveInputValue();
    }
});


// Rule C: The Random Picker (Elimination, Sequential Count, and Saving)
randomButton.addEventListener('click', function() {
    
    if (storedValues.length === 0) {
        displayResult.textContent = "WE HAVE A WINNER! NO MORE COMPETITORS REMAIN! CLICK RESET RUMBLE TO START AGAIN!";
        return;
    }

    let listLength = storedValues.length;
    let randomIndex = Math.floor(Math.random() * listLength);
    let randomValue = storedValues[randomIndex];
    
    // ELIMINATION: Remove the drawn wrestler
    storedValues.splice(randomIndex, 1);
    
    // *** PERSISTENCE: Save the new (shorter) list to Local Storage ***
    saveRoster(storedValues);
    
    // SEQUENTIAL COUNTER
    let entryNumber = entryCounter;
    entryCounter = entryCounter + 1;
    
    updateCountDisplay();

    displayResult.innerHTML = `
        <span class="text-danger">#${entryNumber} ENTRY:</span> 
        <br> ${randomValue.toUpperCase()}!
    `;

    console.log(`Entry #${entryNumber} is: ${randomValue} -- ELIMINATED FROM THE POOL!`);
});


// Reset Function (Optional, but useful for testing persistence)
function resetRoster() {
    storedValues = [...initialRoster];
    entryCounter = 1;
    saveRoster(storedValues); // Must save the reset list!
    updateCountDisplay();
    displayResult.textContent = "WHO IS DRAWING NUMBER ONE?!";
    console.log("Roster Reset. Ready for a new Royal Rumble!");
}

if (resetButton) { // Only add listener if the reset button exists in the HTML
    resetButton.addEventListener('click', resetRoster);
}


// Run the counting function once when the page first loads.
updateCountDisplay();
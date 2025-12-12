// --- Core Storage ---
let storedValues = [
    "Stone Cold Steve Austin", 
    "The Rock", 
    "Roman Reigns", 
    "Cody Rhodes",
    "Brock Lesnar",
    "Seth Rollins"
];

// This variable lives outside the functions, so its value is saved between clicks.
// It tracks the current entry number (starts at 1).
let entryCounter = 1;


// We use document.getElementById() to find things by their unique ID name from the HTML.
let userInput = document.getElementById('userInput');         
let saveButton = document.getElementById('saveButton');       
let randomButton = document.getElementById('randomButton');   
let displayResult = document.getElementById('displayResult'); 
let valueCount = document.getElementById('valueCount');      


// --- 2. THE COUNTING FUNCTION ---
function updateCountDisplay() {
    // We change the text of the 'valueCount' element.
    // The .length property tells us how many items are in the 'storedValues' list.
    valueCount.textContent = `Current Roster Size: ${storedValues.length} Superstars`;
}


// --- 3. THE SAVING FUNCTION ---
function saveInputValue() {
    let inputValue = userInput.value.trim();

    if (inputValue !== '') { 
        
        // This is how we add the new name to the end of our main list.
        storedValues.push(inputValue); 
        
        // Clear the input box so the user can type the next name.
        userInput.value = '';

        // Run our counting function to update the screen right away.
        updateCountDisplay();
    }
}


// --- 4. STARTING THE ACTION (EVENT LISTENERS) ---
saveButton.addEventListener('click', function() {
    saveInputValue();
});


userInput.addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); 
        saveInputValue();
    }
});


// Rule C: When the "HIT THE GONG!" button is clicked. (The Random Picker)
randomButton.addEventListener('click', function() {
    
    // Safety check: Are there any wrestlers to pick?
    if (storedValues.length === 0) {
        displayResult.textContent = "WE HAVE A WINNER! NO MORE COMPETITORS REMAIN!";
        return; // Stop the function here.
    }

    // Step 1: Get the total number of wrestlers in the list.
    let listLength = storedValues.length;

    // Step 2: Calculate a random index number.
    let randomIndex = Math.floor(Math.random() * listLength);
    
    // Step 3: Use the random index to pull the name out of the list.
    let randomValue = storedValues[randomIndex];
    
    // --- NEW ELIMINATION LOGIC ---
    // The .splice() method removes the wrestler we just picked.
    // .splice(starting position, how many items to remove)
    storedValues.splice(randomIndex, 1);
    

    // --- SEQUENTIAL COUNTER LOGIC ---
    // The entry number is taken from our global counter.
    let entryNumber = entryCounter;
    
    // We then increase the counter by 1, ready for the next button click.
    entryCounter = entryCounter + 1;
    
    // Update the counter on the screen to show one fewer wrestler.
    updateCountDisplay();

    
    // We update the results box with the entry number and the wrestler name.
    displayResult.innerHTML = `
        <span class="text-danger">#${entryNumber} ENTRY:</span> 
        <br> ${randomValue.toUpperCase()}!
    `;

    // You can see this message in the browser's console (Developer Tools).
    console.log(`Entry #${entryNumber} is: ${randomValue} -- ELIMINATED FROM THE POOL!`);
});


// Run the counting function once when the page first loads to show the starting 6 wrestlers.
updateCountDisplay();
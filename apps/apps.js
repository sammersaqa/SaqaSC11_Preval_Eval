let storedValues = [
    "Stone Cold Steve Austin", 
    "The Rock", 
    "Roman Reigns", 
    "Cody Rhodes",
    "Brock Lesnar",
    "Seth Rollins"
];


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
// This set of instructions runs when the user wants to save a new wrestler name.
function saveInputValue() {
    // Get the text from the input box. .trim() removes extra spaces.
    let inputValue = userInput.value.trim();

    // Check if the input box actually has text in it. If (inputValue) means "if it's NOT empty."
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


// Rule B: When a key is pressed while the user is typing in the input box.
userInput.addEventListener('keyup', function(event) {
    // Check if the key that was released is the 'Enter' key.
    if (event.key === 'Enter') {
        // Stop the browser from doing its normal Enter key action (like refreshing).
        event.preventDefault(); 
        // Run the same instructions as the button click.
        saveInputValue();
    }
});


// Rule C: When the "HIT THE GONG!" button is clicked. (The Random Picker)
randomButton.addEventListener('click', function() {
    
    // Safety check: Are there any wrestlers to pick?
    if (storedValues.length === 0) {
        displayResult.textContent = "THE ARENA IS EMPTY! SIGN SOME COMPETITORS!";
        return; // Stop the function here.
    }

    // Step 1: Get the total number of wrestlers in the list.
    let listLength = storedValues.length;

    // Step 2: Math.random() gives a random number between 0 and 1 (like 0.45 or 0.98).
    // Multiplying it by listLength gives us a number between 0 and listLength.
    // Math.floor() then rounds it down to a whole number. This number is the "spot" in the list.
    let randomIndex = Math.floor(Math.random() * listLength);
    
    // Step 3: Use the random "spot" number to pull the name out of the list.
    let randomValue = storedValues[randomIndex];
    
    // Bonus Step: Get a random entry number between 1 and 30 for the theme.
    let entryNumber = Math.floor(Math.random() * 30) + 1;

    
    // We update the results box with the entry number and the wrestler name.
    displayResult.innerHTML = `
        <span class="text-danger">#${entryNumber} ENTRY:</span> 
        <br> ${randomValue.toUpperCase()}!
    `;

    // You can see this message in the browser's console (Developer Tools).
    console.log(`Entry #${entryNumber} is: ${randomValue}`);
});


// Run the counting function once when the page first loads to show the starting 6 wrestlers.
updateCountDisplay();
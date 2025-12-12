const STORAGE_KEY = 'rumbleRoster';

// This function saves the current wrestler list to the browser's storage.
function saveRoster(rosterArray) {
    // Convert the JavaScript array into a single text string (JSON format).
    const rosterString = JSON.stringify(rosterArray);

    // Save the text string into the browser's local storage under our unique key.
    localStorage.setItem(STORAGE_KEY, rosterString);
}

// This function loads the wrestler list from the browser's storage.
function loadRoster() {
    // Try to get the saved text string from local storage.
    const rosterString = localStorage.getItem(STORAGE_KEY);

    // Check if a saved list exists.
    if (rosterString) {
        // If saved data exists, convert the text string back into a JavaScript array.
        return JSON.parse(rosterString);
    } else {
        // If nothing is saved yet, return an empty array.
        return [];
    }
}
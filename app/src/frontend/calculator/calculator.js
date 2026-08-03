document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateAdd);
    }
});

async function calculateAdd() {
    const numA = parseFloat(document.getElementById('numA').value);
    const numB = parseFloat(document.getElementById('numB').value);
    const resultDisplay = document.getElementById('resultDisplay');

    if (isNaN(numA) || isNaN(numB)) {
        resultDisplay.textContent = "Please enter valid numbers";
        resultDisplay.className = "error-message";
        return;
    }

    resultDisplay.className = "";
    resultDisplay.textContent = "Calculating...";

    try {
        // FIXED: Explicitly targeting port 8080 on localhost
        const response = await fetch('http://127.0.0.1:8080/calculator/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                a: numA,
                b: numB
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        resultDisplay.textContent = data;

    } catch (error) {
        console.error('Fetch error:', error);
        resultDisplay.textContent = "Server Error / Connection Refused";
        resultDisplay.className = "error-message";
    }
}
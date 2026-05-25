    function checkBreach() {
    const email = document.getElementById("emailInput").value.toLowerCase();
    const results = document.getElementById("results");

    results.innerHTML = "Checking...";

    fetch("data/breaches.json")
    .then(res => res.json())
    .then(data => {
        const matches = data.filter(breach =>
        breach.affectedEmails.includes(email)
        );

        if (matches.length === 0) {
        results.innerHTML = "<h3>No breaches found for this email.</h3>";
        return;
        }

        results.innerHTML = "<h3>Breaches found:</h3>" +
            matches.map(breach => `
            <div>
                <h3>${breach.site} (${breach.year})</h3>
                <p>Risk: ${breach.risk}</p>
                <p>${breach.description}</p>
            </div>    
        `);
    });
}
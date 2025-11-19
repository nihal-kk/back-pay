
document.getElementById("transactionForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const number = document.getElementById("number").value;
    const email = document.getElementById("email").value;
    const amount = document.getElementById("amount").value;

    const status = document.getElementById("status");

    // your webhook endpoint
    const webhookURL = "https://nihaaltech.app.n8n.cloud/webhook-test/user-verified";

    const data = {
        name: name,
        number: number,
        email: email,
        amount: amount
    };

    try {
        const response = await fetch(webhookURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            status.textContent = "Transaction sent successfully!";
            status.style.color = "green";
            document.getElementById("transactionForm").reset();
        } else {
            status.textContent = "Error sending transaction.";
            status.style.color = "red";
        }
    } 
    catch (error) {
        status.textContent = "Network error: " + error;
        status.style.color = "red";
    }
});


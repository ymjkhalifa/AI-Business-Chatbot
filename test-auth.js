const response = await fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: "test@example.com",
        password: "Test1234"
    })
});

console.log("STATUS:", response.status);

const data = await response.json();

console.log("RESPONSE:", data);
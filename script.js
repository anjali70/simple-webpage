// Change greeting when button is clicked
document.getElementById("greetBtn").addEventListener("click", function() {
    const name = document.getElementById("nameInput").value.trim();
    const greeting = document.getElementById("greeting");

    if (name) {
        greeting.textContent = "Hello, " + name;
    } else {
        greeting.textContent = "Hello";
    }
});

// Boxes click (change their color again for demo)
document.getElementById("redBox").addEventListener("click", function() {
    this.style.backgroundColor = "red";
});

document.getElementById("blueBox").addEventListener("click", function() {
    this.style.backgroundColor = "blue";
});

document.getElementById("greenBox").addEventListener("click", function() {
    this.style.backgroundColor = "green";
});

document.getElementById("yellowBox").addEventListener("click", function() {
    this.style.backgroundColor = "yellow";
});

let btn = document.getElementById("btn");
btn.addEventListener("click", greet);

function greet() {
    let name1=prompt("Please enter your name:");
    let age= prompt("enter your age:");
    let greetingMessage = `Hello, ${name1}! You are ${age} years old.`;
    document.getElementById("greeting").innerText = greetingMessage;
}
        
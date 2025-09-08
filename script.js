function greetUser() {
  let name = document.getElementById("nameInput").value;
  document.getElementById("greeting").innerText = "Hello, " + name + "!";
}

function changeBackground() {
  document.body.style.backgroundColor = "lightblue";
}

function printNumbers() {
  let output = "";
  for (let i = 1; i <= 5; i++) {
    output += i + " ";
  }
  document.getElementById("numbers").innerText = output;
}

function toggleGreeting() {
  let greet = document.getElementById("greeting");
  if (greet.style.display === "none") {
    greet.style.display = "block";
  } else {
    greet.style.display = "none";
  }
}

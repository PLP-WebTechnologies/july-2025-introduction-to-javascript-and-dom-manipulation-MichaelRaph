// Part 1: Variable declarations and conditionals
let isHeadingUpdated = false;
let isNumbersShown = false;
let isBgChanged = false;

// Part 2: Functions

// Toggle heading text
function updateHeading() {
  const heading = document.getElementById("heading");
  if (!isHeadingUpdated) {
    heading.textContent = "Welcome Michael!";
    isHeadingUpdated = true;
  } else {
    heading.textContent = "Hello, Guest!";
    isHeadingUpdated = false;
  }
}

// Toggle number list
function showNumbers() {
  const list = document.getElementById("numberList");
  list.innerHTML = ""; // Clear the list

  if (!isNumbersShown) {
    // Part 3: Loop example 1
    for (let i = 1; i <= 5; i++) {
      const li = document.createElement("li");
      li.textContent = "Number " + i;
      list.appendChild(li);
    }
    isNumbersShown = true;
  } else {
    // Clear back to default state
    list.innerHTML = "";
    isNumbersShown = false;
  }
}

// Toggle background color
function changeBackgroundColor() {
  if (!isBgChanged) {
    document.body.style.backgroundColor = "#d0f0c0"; // light green
    isBgChanged = true;
  } else {
    document.body.style.backgroundColor = "#f5f5f5"; // default
    isBgChanged = false;
  }
}

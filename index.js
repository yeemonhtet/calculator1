const addTag = document.getElementById("a");
const subTag = document.getElementById("s");
const body = document.body;

addTag.addEventListener("click", () => {
let input1 = document.getElementById("input1").value;
let input2 = document.getElementById("input2").value;

  let result = parseFloat(input1) + parseFloat(input2);
  const addResult = document.createElement("div");
  addResult.textContent = result;
  body.appendChild(addResult);
});

subTag.addEventListener("click", () => {
let input1 = document.getElementById("input1").value;
let input2 = document.getElementById("input2").value;

  let result = parseFloat(input1) - parseFloat(input2);
  const subResult = document.createElement("div");
  subResult.textContent = result;
  body.appendChild(subResult);
});

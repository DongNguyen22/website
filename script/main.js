var hv = document.querySelector(".container");

var inputDiv = document.createElement("div");
inputDiv.innerHTML = '<input type="number" id="input" placeholder="Nhập kích thước"> <button id="button">Nhập</button>';
document.body.insertBefore(inputDiv, hv);

var input = document.querySelector("#input");
var button = document.querySelector("#button");

button.onclick = function() {
  const size = parseInt(input.value);
  if (!size || size <= 0) return alert("Vui lòng nhập kích thước hợp lệ!");
  
  hv.innerHTML = "";
  hv.style.display = "flex";
  hv.style.flexWrap = "wrap";
  hv.style.width = "600px";
  hv.style.height = "600px";

  const cellSize = 100 / size;

  for (let i = 0; i < size * size; i++) {
    const box = document.createElement("div");
    box.className = "box";
    box.style.flexBasis = `calc(${cellSize}%)`;
    box.style.border = "1px solid #ccc";
    box.style.transition = "background-color 0.2s";

    box.dataset.darkness = 0;

    box.addEventListener("mouseover", function() {
  var r = Math.floor(Math.random() * 256);
  var g = Math.floor(Math.random() * 256);
  var b = Math.floor(Math.random() * 256);
  box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});


    hv.appendChild(box);
  }
};

let resolutionSlider = document.querySelector("#resolution-slider");
let resolutionInput = document.querySelector("#resolution-value");
let resolutionIncreaseBtn = document.querySelector("#increase");
let resolutionDecreaseBtn = document.querySelector("#decrease"); 
let gridSize = resolutionInput.value;
let grid = document.querySelector(".grid");

document.addEventListener("DOMContentLoaded", init);

resolutionInput.addEventListener("input", () => {
    resolutionSlider.value = resolutionInput.value;
    init();
})
resolutionSlider.addEventListener("input", () => {
    resolutionInput.value = resolutionSlider.value;
    init();
})

resolutionIncreaseBtn.addEventListener("click", () => {
    resolutionSlider.stepUp(10);
    resolutionInput.value = resolutionSlider.value;
    init();
})

resolutionDecreaseBtn.addEventListener("click", () => {
    resolutionSlider.stepDown(10);
    resolutionInput.value = resolutionSlider.value;
    init();
})

function init() {
    while(grid.firstChild) {
        grid.removeChild(grid.firstChild);
    }
    const gridSize = resolutionInput.value;
    for (let i = 0; i < gridSize; i++) {
        let row = document.createElement("div");
        row.classList.add("row");
        for (let i = 0; i < gridSize; i++) {
            let cell = document.createElement("div");
            cell.classList.add("cell");
            row.appendChild(cell);
        }
        grid.appendChild(row);
    }
}

let color = "black";
grid.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = color;
});

let resetBtn = document.querySelector("#reset");
resetBtn.addEventListener("click", init);
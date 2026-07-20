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
    if (color == "random") {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        e.target.style.opacity = 1.0;
    }
    else if (color == "erase") {
        e.target.style.backgroundColor = "";
    }
    else {
        if (e.target.style.backgroundColor == color) {
            e.target.style.opacity = Number(e.target.style.opacity) + 0.2;
        }
        else e.target.style.opacity = 0.6;
        e.target.style.backgroundColor = color;
    }
});

let resetBtn = document.querySelector("#reset");
resetBtn.addEventListener("click", init);

let colorBtns = document.querySelectorAll(".paint");
let eraserBtn = document.querySelector("#eraser");
colorBtns.forEach((colorBtn) => {
    colorBtn.addEventListener("click", () => {
        colorBtns.forEach((colorBtn) => colorBtn.style.borderWidth = "2px")
        colorBtn.style.borderWidth = "8px";
        grid.style.cursor = "crosshair";
        switch (colorBtn.getAttribute("id")) {
            case "black-color":
                color = "black";
                break;

            case "blue-color":
                color = "blue";
                break;
            case "red-color":
                color = "red";
                break;
            default:
                color = "random";
                break;
        }
    })
})

eraserBtn.addEventListener("click", () => {
    color = "erase";
    grid.style.cursor = 'url("/assets/eraser.cur"), auto';
    colorBtns.forEach((element) => {
        element.style.borderWidth = "2px";
    })
});
let resolutionSlider = document.querySelector("#resolution-slider");
let resolutionInput = document.querySelector("#resolution-value");
let resolutionIncreaseBtn = document.querySelector("#increase");
let resolutionDecreaseBtn = document.querySelector("decrease"); 

resolutionInput.addEventListener("input", () => {
    console.log("detected");
    console.log(resolutionInput.value);
})


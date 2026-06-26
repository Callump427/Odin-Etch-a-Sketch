const gridContainer = document.getElementById("grid-container");
const clearButton = document.getElementById("clear-button");
const resizeButton = document.getElementById("resize-button");

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function createGrid(size) {
    gridContainer.innerHTML = ""; // Clear existing grid

    for (let r = 1; r <= size; r++) {
        const row = document.createElement("div");
        row.classList.add("grid-row");

        // Inner loop to create boxes for current row
        for (let c = 1; c <= size; c++) {
            const box = document.createElement("div");
            box.classList.add("grid-box");

                const red = getRandomInt(256); 
                const green = getRandomInt(256);
                const blue = getRandomInt(256);

            box.addEventListener("mouseover", () => {
                box.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
                box.style.color = "white";
                box.style.opacity = "0.5";
            });

            row.appendChild(box);
        }
        gridContainer.appendChild(row)
    }

    ;

}
// Initial grid set up 16 x 16 boxes
createGrid(16); 

// Resize button functionality
resizeButton.addEventListener("click", () => {
    let newSize = prompt("Enter new grid size (1-100):");
    newSize = parseInt(newSize);
    
    // Validation of input
    if (newSize >= 1 && newSize <= 100) {
        createGrid(newSize);
    } else {
        alert("Invalid grid size. Please enter a number between 1 and 100.");
    }
});

// Clear button functionality (Consolidated into one)
clearButton.addEventListener("click", () => {
    // We grab the elements fresh inside the click event so it finds the newly resized boxes too!
    const gridBoxes = document.querySelectorAll(".grid-box");
    gridBoxes.forEach(box => {
        box.style.backgroundColor = "white";
        box.style.opacity = "1";
    });
});



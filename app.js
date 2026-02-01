let container = document.querySelector('.container');
let input = document.querySelector('#size');
let size = 16;
let label = document.querySelector('label[for="size"]');
let clearButton = document.querySelector('#clear');
let colorButton = document.querySelector('#colorize');
let colorToggle = false;


function generateGrid(size) {
    container.innerHTML = '';
    let totalNum = size * size;
    let squareSize = 100 / size;

    for (let i = 0; i < totalNum; i++) {
        let newDiv = document.createElement('div');
        newDiv.style.width = `${squareSize}%`;
        newDiv.style.height = `${squareSize}%`;
        newDiv.addEventListener('mouseover', () => {
            color = '#707070';
            
            if (colorToggle === true) {
                const psychedelicPallete = ['#EF476F', '#FFD166', '#06D6A0', '#118AB2', '#073B4C', '#FFED66'];
                color = psychedelicPallete[Math.floor(Math.random() * psychedelicPallete.length)];
            }
            newDiv.style.backgroundColor = `${color}`;
        });
        container.appendChild(newDiv);
    }
}

function clearGrid() {
    let gridItems = document.querySelectorAll('.container > div');
    gridItems.forEach(item => item.style.backgroundColor = '');
}

generateGrid(size);

input.addEventListener('input', (e) => {
    size = e.target.value;
    label.textContent = `Size: ${size} X ${size}`;
    generateGrid(size);
});


colorButton.addEventListener('click', () => {
    colorToggle = !colorToggle;

    if (colorToggle) {
        colorButton.style.backgroundColor = '#FFED66';
    } else {
        colorButton.style.backgroundColor = 'white';
    }
});

clearButton.addEventListener('click', clearGrid);
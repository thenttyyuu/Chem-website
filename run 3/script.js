// Database of first 36 elements with rough standard values for trends
// Radius (pm), Ionization Energy (kJ/mol), Electron Affinity (kJ/mol), Electronegativity (Pauling scale)
const elementsData = [
    { n: 1, sym: 'H', name: 'Hydrogen', col: 1, row: 1, rad: 53, ie: 1312, ea: 73, en: 2.2 },
    { n: 2, sym: 'He', name: 'Helium', col: 18, row: 1, rad: 31, ie: 2372, ea: 0, en: 0 },
    { n: 3, sym: 'Li', name: 'Lithium', col: 1, row: 2, rad: 167, ie: 520, ea: 60, en: 0.98 },
    { n: 4, sym: 'Be', name: 'Beryllium', col: 2, row: 2, rad: 112, ie: 899, ea: 0, en: 1.57 },
    { n: 5, sym: 'B', name: 'Boron', col: 13, row: 2, rad: 87, ie: 801, ea: 27, en: 2.04 },
    { n: 6, sym: 'C', name: 'Carbon', col: 14, row: 2, rad: 67, ie: 1086, ea: 122, en: 2.55 },
    { n: 7, sym: 'N', name: 'Nitrogen', col: 15, row: 2, rad: 56, ie: 1402, ea: 7, en: 3.04 },
    { n: 8, sym: 'O', name: 'Oxygen', col: 16, row: 2, rad: 48, ie: 1314, ea: 141, en: 3.44 },
    { n: 9, sym: 'F', name: 'Fluorine', col: 17, row: 2, rad: 42, ie: 1681, ea: 328, en: 3.98 },
    { n: 10, sym: 'Ne', name: 'Neon', col: 18, row: 2, rad: 38, ie: 2081, ea: 0, en: 0 },
    { n: 11, sym: 'Na', name: 'Sodium', col: 1, row: 3, rad: 190, ie: 496, ea: 53, en: 0.93 },
    { n: 12, sym: 'Mg', name: 'Magnesium', col: 2, row: 3, rad: 145, ie: 738, ea: 0, en: 1.31 },
    { n: 13, sym: 'Al', name: 'Aluminum', col: 13, row: 3, rad: 118, ie: 578, ea: 43, en: 1.61 },
    { n: 14, sym: 'Si', name: 'Silicon', col: 14, row: 3, rad: 111, ie: 786, ea: 134, en: 1.9 },
    { n: 15, sym: 'P', name: 'Phosphorus', col: 15, row: 3, rad: 98, ie: 1012, ea: 72, en: 2.19 },
    { n: 16, sym: 'S', name: 'Sulfur', col: 16, row: 3, rad: 88, ie: 1000, ea: 200, en: 2.58 },
    { n: 17, sym: 'Cl', name: 'Chlorine', col: 17, row: 3, rad: 79, ie: 1251, ea: 349, en: 3.16 },
    { n: 18, sym: 'Ar', name: 'Argon', col: 18, row: 3, rad: 71, ie: 1521, ea: 0, en: 0 },
    { n: 19, sym: 'K', name: 'Potassium', col: 1, row: 4, rad: 243, ie: 419, ea: 48, en: 0.82 },
    { n: 20, sym: 'Ca', name: 'Calcium', col: 2, row: 4, rad: 194, ie: 590, ea: 2, en: 1.0 },
    { n: 21, sym: 'Sc', name: 'Scandium', col: 3, row: 4, rad: 184, ie: 633, ea: 18, en: 1.36 },
    { n: 22, sym: 'Ti', name: 'Titanium', col: 4, row: 4, rad: 176, ie: 659, ea: 8, en: 1.54 },
    { n: 23, sym: 'V', name: 'Vanadium', col: 5, row: 4, rad: 171, ie: 651, ea: 51, en: 1.63 },
    { n: 24, sym: 'Cr', name: 'Chromium', col: 6, row: 4, rad: 166, ie: 653, ea: 64, en: 1.66 },
    { n: 25, sym: 'Mn', name: 'Manganese', col: 7, row: 4, rad: 161, ie: 717, ea: 0, en: 1.55 },
    { n: 26, sym: 'Fe', name: 'Iron', col: 8, row: 4, rad: 156, ie: 762, ea: 16, en: 1.83 },
    { n: 27, sym: 'Co', name: 'Cobalt', col: 9, row: 4, rad: 152, ie: 760, ea: 64, en: 1.88 },
    { n: 28, sym: 'Ni', name: 'Nickel', col: 10, row: 4, rad: 149, ie: 737, ea: 112, en: 1.91 },
    { n: 29, sym: 'Cu', name: 'Copper', col: 11, row: 4, rad: 145, ie: 745, ea: 118, en: 1.9 },
    { n: 30, sym: 'Zn', name: 'Zinc', col: 12, row: 4, rad: 142, ie: 906, ea: 0, en: 1.65 },
    { n: 31, sym: 'Ga', name: 'Gallium', col: 13, row: 4, rad: 136, ie: 579, ea: 29, en: 1.81 },
    { n: 32, sym: 'Ge', name: 'Germanium', col: 14, row: 4, rad: 125, ie: 762, ea: 119, en: 2.01 },
    { n: 33, sym: 'As', name: 'Arsenic', col: 15, row: 4, rad: 114, ie: 947, ea: 78, en: 2.18 },
    { n: 34, sym: 'Se', name: 'Selenium', col: 16, row: 4, rad: 103, ie: 941, ea: 195, en: 2.55 },
    { n: 35, sym: 'Br', name: 'Bromine', col: 17, row: 4, rad: 94, ie: 1140, ea: 325, en: 2.96 },
    { n: 36, sym: 'Kr', name: 'Krypton', col: 18, row: 4, rad: 88, ie: 1351, ea: 0, en: 3.0 }
];

// App State
let element1 = null;
let element2 = null;
let currentTurn = 1; // 1 means next click sets element1 (blue), 2 means element2 (green)

const tableContainer = document.getElementById('periodic-table');
const cardBlue = document.getElementById('card-blue');
const cardGreen = document.getElementById('card-green');
const compCard = document.getElementById('comparison-card');
const compContent = document.getElementById('comparison-content');

// 1. Initialize Periodic Table
function buildTable() {
    elementsData.forEach(el => {
        const div = document.createElement('div');
        div.className = 'element';
        div.style.gridColumn = el.col;
        div.style.gridRow = el.row;
        div.innerHTML = `
            <span class="number">${el.n}</span>
            <div class="symbol">${el.sym}</div>
        `;
        
        div.addEventListener('click', () => handleElementClick(el, div));
        tableContainer.appendChild(div);
    });
}

// 2. Handle Clicks
function handleElementClick(elData, domNode) {
    // Clear previous highlights based on whose turn it is
    if (currentTurn === 1) {
        element1 = elData;
        clearHighlight('selected-blue');
        domNode.classList.add('selected-blue');
        updateCard(cardBlue, element1, 'Blue');
        currentTurn = 2;
    } else {
        element2 = elData;
        clearHighlight('selected-green');
        domNode.classList.add('selected-green');
        updateCard(cardGreen, element2, 'Green');
        currentTurn = 1;
    }

    // If both are selected, show the comparison
    if (element1 && element2) {
        renderComparison();
    }
}

function clearHighlight(className) {
    const existing = document.querySelector(`.${className}`);
    if (existing) existing.classList.remove(className);
}

// 3. Update the Left Cards
function updateCard(cardElement, data, colorName) {
    cardElement.innerHTML = `
        <h2>${data.sym}</h2>
        <p class="name">${data.name}</p>
        <p class="details">Atomic No: ${data.n}</p>
    `;
}

// 4. Render the Comparison Bars
function renderComparison() {
    compCard.classList.remove('hidden');
    
    compContent.innerHTML = `
        ${createBar('Atomic Radius (pm)', element1.rad, element2.rad)}
        ${createBar('Ionization Energy (kJ/mol)', element1.ie, element2.ie)}
        ${createBar('Electron Affinity (kJ/mol)', element1.ea, element2.ea)}
        ${createBar('Electronegativity', element1.en, element2.en)}
    `;
}

function createBar(title, val1, val2) {
    // Handle cases where values are 0 or missing
    const total = val1 + val2;
    let pct1 = 50;
    let pct2 = 50;

    if (total > 0) {
        pct1 = (val1 / total) * 100;
        pct2 = (val2 / total) * 100;
    } else if (total === 0) {
        pct1 = 0;
        pct2 = 0;
    }

    return `
        <div class="stat-group">
            <div class="stat-header">
                <span style="color: #2980b9;">${val1}</span>
                <span>${title}</span>
                <span style="color: #27ae60;">${val2}</span>
            </div>
            <div class="bar-container">
                <div class="bar-blue" style="width: ${pct1}%"></div>
                <div class="bar-green" style="width: ${pct2}%"></div>
            </div>
        </div>
    `;
}

// Start the app
buildTable();
// Grid configuration
const GRID_SIZE = 20; // 20x20 grid based on the image

// Tooltip element
const tooltip = document.getElementById('tooltip');

// Get ball data for a grid position
function getBallData(row, col) {
    const key = `r${row}_c${col}`;
    const ballId = gridMapping[key];

    if (ballId && ballData[ballId]) {
        return ballData[ballId];
    }

    // Return placeholder data for unmapped cells
    return {
        name: `Unknown Ball`,
        description: `Position: Row ${row}, Column ${col}. Ball data not yet mapped.`,
        type: "unknown"
    };
}

// Show tooltip
function showTooltip(event, row, col) {
    const ball = getBallData(row, col);

    tooltip.innerHTML = `
        <div class="tooltip-title">${ball.name}</div>
        <div class="tooltip-description">${ball.description}</div>
        <div class="tooltip-type">${ball.type}</div>
    `;

    // Position tooltip near the cursor
    const offsetX = 20;
    const offsetY = 20;

    tooltip.style.left = `${event.clientX + offsetX}px`;
    tooltip.style.top = `${event.clientY + offsetY}px`;

    tooltip.classList.add('show');
}

// Hide tooltip
function hideTooltip() {
    tooltip.classList.remove('show');
}

// Update tooltip position on mouse move
function updateTooltipPosition(event) {
    const offsetX = 20;
    const offsetY = 20;

    tooltip.style.left = `${event.clientX + offsetX}px`;
    tooltip.style.top = `${event.clientY + offsetY}px`;
}

// Initialize the grid with real extracted icons
function initGrid() {
    const mainGrid = document.getElementById('mainGrid');

    // Create a full 20x20 grid using the extracted icons
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;

            // Create icon filename based on row and column
            const iconFilename = `icon_r${String(row).padStart(2, '0')}_c${String(col).padStart(2, '0')}.png`;
            const iconPath = `icons/${iconFilename}`;

            // Create an image element
            const img = document.createElement('img');
            img.src = iconPath;
            img.alt = `Ball at ${row},${col}`;
            img.loading = 'lazy'; // Lazy load images for better performance

            // Handle image load error (for empty cells)
            img.onerror = function() {
                cell.classList.add('empty');
                cell.removeChild(img);
            };

            // Handle successful image load
            img.onload = function() {
                cell.classList.add('has-icon');
            };

            cell.appendChild(img);

            // Add hover event listeners
            cell.addEventListener('mouseenter', handleCellHover);
            cell.addEventListener('mouseleave', handleCellLeave);
            cell.addEventListener('mousemove', handleCellMove);

            mainGrid.appendChild(cell);
        }
    }
}

// Handle cell hover - highlight row and column
function handleCellHover(event) {
    const cell = event.target.closest('.grid-cell');
    if (!cell) return;

    const hoveredRow = parseInt(cell.dataset.row);
    const hoveredCol = parseInt(cell.dataset.col);

    const allCells = document.querySelectorAll('.grid-cell');

    allCells.forEach(c => {
        const cellRow = parseInt(c.dataset.row);
        const cellCol = parseInt(c.dataset.col);

        // Highlight cells in the same row or column
        if (cellRow === hoveredRow || cellCol === hoveredCol) {
            c.classList.add('highlighted');
            c.classList.remove('muted');
        } else {
            // Mute all other cells
            c.classList.add('muted');
            c.classList.remove('highlighted');
        }
    });

    // Update cell info display
    updateCellInfo(hoveredRow, hoveredCol);

    // Show tooltip
    showTooltip(event, hoveredRow, hoveredCol);
}

// Handle cell mouse move - update tooltip position
function handleCellMove(event) {
    updateTooltipPosition(event);
}

// Handle cell leave - remove all highlighting
function handleCellLeave() {
    const allCells = document.querySelectorAll('.grid-cell');
    allCells.forEach(cell => {
        cell.classList.remove('highlighted', 'muted');
    });

    // Reset cell info display
    const cellPosition = document.getElementById('cellPosition');
    if (cellPosition) {
        cellPosition.textContent = 'Hover over a cell to see its position';
    }

    // Hide tooltip
    hideTooltip();
}

// Update cell info display
function updateCellInfo(row, col) {
    const cellPosition = document.getElementById('cellPosition');
    if (cellPosition) {
        cellPosition.textContent = `Row ${row} × Column ${col} | Grid Position: [${row}, ${col}]`;
    }
}

// Add click functionality for additional interaction
function addClickHandlers() {
    const cells = document.querySelectorAll('.grid-cell');

    cells.forEach(cell => {
        cell.addEventListener('click', function() {
            const row = this.dataset.row;
            const col = this.dataset.col;

            // Log to console for debugging/future features
            console.log(`Clicked: Row ${row}, Column ${col}`);

            // You could expand this to show evolution info, ball names, etc.
        });
    });
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing Ball x Pit Evolution Chart...');
    initGrid();

    // Wait a bit for images to load, then add click handlers
    setTimeout(() => {
        addClickHandlers();
        console.log('Chart initialized successfully!');
    }, 1000);
});

// Export for debugging
window.BallPitChart = {
    initGrid,
    GRID_SIZE,
    updateCellInfo
};

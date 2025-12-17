"""
Find all non-empty cells by checking which icons have actual content
"""

import os
from PIL import Image
import numpy as np

def is_cell_empty(icon_path):
    """Check if a cell is mostly empty/dark (like the X marks)"""
    try:
        img = Image.open(icon_path).convert('L')  # Convert to grayscale
        arr = np.array(img)

        # Calculate mean brightness
        mean_brightness = arr.mean()

        # If very dark (< 30), likely empty
        # If has some brightness, likely has a ball
        return mean_brightness < 30
    except:
        return True

def find_all_balls():
    """Find all non-empty cells in the grid"""
    non_empty = []

    for row in range(20):
        for col in range(20):
            icon_path = f'icons/icon_r{row:02d}_c{col:02d}.png'

            if os.path.exists(icon_path) and not is_cell_empty(icon_path):
                non_empty.append((row, col))

    return non_empty

if __name__ == "__main__":
    print("Finding non-empty cells...")
    cells = find_all_balls()

    print(f"\nFound {len(cells)} non-empty cells:\n")

    # Group by row for easier reading
    by_row = {}
    for row, col in cells:
        if row not in by_row:
            by_row[row] = []
        by_row[row].append(col)

    for row in sorted(by_row.keys()):
        cols = by_row[row]
        print(f"Row {row:2d}: columns {cols}")

    # Generate mapping template
    print("\n" + "="*60)
    print("Mapping template for ball-data.js:")
    print("="*60)

    for row, col in cells:
        print(f'    "r{row}_c{col}": "IDENTIFY_ME",  // Row {row}, Col {col}')

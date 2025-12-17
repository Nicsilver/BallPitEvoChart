"""
Ball Identification Helper
Displays icons in a grid to help identify and map balls
"""

import os
from PIL import Image
import matplotlib.pyplot as plt

def show_grid_section(start_row, start_col, rows=5, cols=5):
    """Show a section of the grid for identification"""
    fig, axes = plt.subplots(rows, cols, figsize=(15, 15))
    fig.suptitle(f'Grid Section: Rows {start_row}-{start_row+rows-1}, Cols {start_col}-{start_col+cols-1}',
                 fontsize=16)

    for r in range(rows):
        for c in range(cols):
            row = start_row + r
            col = start_col + c

            if row >= 20 or col >= 20:
                axes[r, c].axis('off')
                continue

            icon_path = f'icons/icon_r{row:02d}_c{col:02d}.png'

            if os.path.exists(icon_path):
                img = Image.open(icon_path)
                axes[r, c].imshow(img)
                axes[r, c].set_title(f'r{row} c{col}', fontsize=8)
                axes[r, c].axis('off')
            else:
                axes[r, c].text(0.5, 0.5, 'Missing', ha='center', va='center')
                axes[r, c].set_title(f'r{row} c{col}', fontsize=8)
                axes[r, c].axis('off')

    plt.tight_layout()
    plt.show()

def show_all_icons():
    """Show all 400 icons in a 20x20 grid"""
    fig, axes = plt.subplots(20, 20, figsize=(20, 20))
    fig.suptitle('Complete Ball x Pit Grid - All 400 Cells', fontsize=16)

    for row in range(20):
        for col in range(20):
            icon_path = f'icons/icon_r{row:02d}_c{col:02d}.png'

            if os.path.exists(icon_path):
                try:
                    img = Image.open(icon_path)
                    axes[row, col].imshow(img)
                except:
                    pass

            axes[row, col].axis('off')

            # Add grid labels on edges
            if col == 0:
                axes[row, col].text(-0.1, 0.5, f'R{row}',
                                   transform=axes[row, col].transAxes,
                                   fontsize=6, va='center', ha='right')
            if row == 0:
                axes[row, col].text(0.5, 1.1, f'C{col}',
                                   transform=axes[row, col].transAxes,
                                   fontsize=6, ha='center', va='bottom')

    plt.tight_layout()
    plt.savefig('full_grid_overview.png', dpi=150, bbox_inches='tight')
    print("Saved: full_grid_overview.png")
    plt.show()

if __name__ == "__main__":
    print("Ball x Pit Grid Identifier")
    print("=" * 50)
    print("\nGenerating full grid overview...")

    show_all_icons()

    print("\nFull grid saved! You can now identify balls by position.")
    print("\nTo view specific sections, modify the script to call:")
    print("show_grid_section(start_row, start_col, rows, cols)")
